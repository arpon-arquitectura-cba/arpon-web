<?php
/* ARPON · formulario "Inicia tu proyecto" (10/12/2026)
   Recibe la consulta de la web y la manda por correo al estudio desde el propio hosting (Ferozo).
   Reemplaza a FormSubmit. Este repositorio es PÚBLICO: acá no va ninguna clave.
   Además guarda una copia de cada consulta fuera de la web (storagedir/arpon-privado/web-consultas.log),
   por si algún correo no llega. */

declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const DESTINO   = 'arpon.arq@gmail.com';
const REMITENTE = 'web@arponarquitectura.com.ar';
const MAX_POR_HORA = 5;   // por IP

function responder(int $codigo, array $datos): never {
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    responder(405, ['ok' => false, 'error' => 'metodo']);
}

/* solo desde la web del estudio (o la copia local de prueba) */
$origen = $_SERVER['HTTP_ORIGIN'] ?? '';
$origenOk = preg_match('#^https://(www\.)?arponarquitectura\.com\.ar$#', $origen)
         || preg_match('#^http://(localhost|127\.0\.0\.1)(:\d+)?$#', $origen);
if (!$origenOk) {
    responder(403, ['ok' => false, 'error' => 'origen']);
}

$crudo = file_get_contents('php://input', false, null, 0, 20000) ?: '';
$d = json_decode($crudo, true);
if (!is_array($d)) {
    $d = $_POST;
}

/* trampa para robots: si viene lleno, se contesta "ok" y no se manda nada */
if (trim((string)($d['_honey'] ?? '')) !== '') {
    responder(200, ['ok' => true]);
}

function campo(array $d, string $k, int $max): string {
    $v = trim((string)($d[$k] ?? ''));
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
    return mb_substr($v, 0, $max);
}
function linea(string $v): string {           // sin saltos (encabezados y asunto)
    return trim(preg_replace('/[\r\n]+/', ' ', $v) ?? '');
}

$nombre     = linea(campo($d, 'nombre', 120));
$email      = linea(campo($d, 'email', 160));
$telefono   = linea(campo($d, 'telefono', 60));
$ubicacion  = linea(campo($d, 'ubicacion', 160));
$superficie = linea(campo($d, 'superficie', 40));
$tipo       = linea(campo($d, 'tipo', 40));
$mensaje    = campo($d, 'mensaje', 4000);

if ($nombre === '' || $ubicacion === '' || $tipo === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    responder(422, ['ok' => false, 'error' => 'datos']);
}

/* tope por IP para que nadie lo use para mandar correo en masa */
$ip = $_SERVER['REMOTE_ADDR'] ?? 'x';
$marca = sys_get_temp_dir() . '/arpon-form-' . hash('sha256', $ip) . '.json';
$ahora = time();
$envios = [];
if (is_file($marca)) {
    $envios = array_filter((array)json_decode((string)file_get_contents($marca), true), fn($t) => is_int($t) && $t > $ahora - 3600);
}
if (count($envios) >= MAX_POR_HORA) {
    responder(429, ['ok' => false, 'error' => 'muchos']);
}
$envios[] = $ahora;
@file_put_contents($marca, json_encode(array_values($envios)));

/* copia privada fuera de la web (misma carpeta privada que usa la app) */
$privado = dirname(__DIR__, 3) . '/storagedir/arpon-privado';
if (is_dir($privado) && is_writable($privado)) {
    @file_put_contents($privado . '/web-consultas.log', json_encode([
        'fecha' => date('c'), 'nombre' => $nombre, 'email' => $email, 'telefono' => $telefono,
        'ciudad' => $ubicacion, 'superficie' => $superficie, 'tipo' => $tipo, 'mensaje' => $mensaje,
    ], JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
}

$asunto = 'Nueva consulta — Inicia tu proyecto (' . $tipo . ')';
$cuerpo = "Llegó una consulta desde arponarquitectura.com.ar\n\n"
        . "Nombre: $nombre\n"
        . "Email: $email\n"
        . 'Teléfono: ' . ($telefono !== '' ? $telefono : '—') . "\n"
        . "Ciudad: $ubicacion\n"
        . 'Superficie: ' . ($superficie !== '' ? $superficie : '—') . "\n"
        . "Tipo de proyecto: $tipo\n\n"
        . "Mensaje:\n" . ($mensaje !== '' ? $mensaje : '—') . "\n\n"
        . "—\nPara contestar, respondé este correo (va a $email).\n";

$encabezados = implode("\r\n", [
    'From: =?UTF-8?B?' . base64_encode('Web ARPON') . '?= <' . REMITENTE . '>',
    'Reply-To: =?UTF-8?B?' . base64_encode($nombre) . '?= <' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: ARPON web',
]);

$ok = @mail(DESTINO, '=?UTF-8?B?' . base64_encode($asunto) . '?=', $cuerpo, $encabezados, '-f' . REMITENTE);

if (!$ok) {
    responder(502, ['ok' => false, 'error' => 'correo']);
}
responder(200, ['ok' => true]);
