<?php
/* ARPON · formulario "Inicia tu proyecto" (10/12/2026)
   Recibe la consulta de la web y la manda por correo al estudio con el conector de Gmail del estudio
   (el mismo de la app; Ferozo no deja usar mail() de PHP). Reemplaza a FormSubmit. Este repositorio es PÚBLICO: acá no va ninguna clave.
   Además guarda una copia de cada consulta fuera de la web (storagedir/arpon-privado/web-consultas.log),
   por si algún correo no llega. */

declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const DESTINO   = 'arpon.arq@gmail.com';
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
$filas = [
    'Nombre' => $nombre, 'Email' => $email, 'Teléfono' => $telefono !== '' ? $telefono : '—', 'Ciudad' => $ubicacion,
    'Superficie' => $superficie !== '' ? $superficie : '—', 'Tipo de proyecto' => $tipo,
];
$texto = "Llegó una consulta desde arponarquitectura.com.ar\n\n";
foreach ($filas as $k => $v) $texto .= "$k: $v\n";
$texto .= "\nMensaje:\n" . ($mensaje !== '' ? $mensaje : '—') . "\n\nPara contestar, escribile a $email\n";

$e = fn(string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$f = 'font-family:Helvetica,Arial,sans-serif;';
$html = '<div style="background:#F0EFEC;padding:28px 0;"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff;">'
      . '<tr><td style="padding:34px 40px 10px;' . $f . 'font-size:21px;color:#141414;font-weight:bold;">Nueva consulta desde la web</td></tr>'
      . '<tr><td style="padding:0 40px 18px;' . $f . 'font-size:14px;color:#6e6d68;">Formulario "Inicia tu proyecto" · arponarquitectura.com.ar</td></tr>'
      . '<tr><td style="padding:0 40px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">';
foreach ($filas as $k => $v) {
    $html .= '<tr><td style="padding:9px 0;border-top:1px solid #e6e5e1;' . $f . 'font-size:14px;color:#6e6d68;width:150px;">' . $e($k) . '</td>'
           . '<td style="padding:9px 0;border-top:1px solid #e6e5e1;' . $f . 'font-size:15px;color:#141414;">' . $e($v) . '</td></tr>';
}
$html .= '</table></td></tr>'
       . '<tr><td style="padding:18px 40px 6px;' . $f . 'font-size:14px;color:#6e6d68;">Mensaje</td></tr>'
       . '<tr><td style="padding:0 40px 24px;' . $f . 'font-size:15.5px;line-height:1.55;color:#141414;">' . nl2br($e($mensaje !== '' ? $mensaje : '—')) . '</td></tr>'
       . '<tr><td style="padding:0 40px 36px;"><a href="mailto:' . $e($email) . '?subject=' . rawurlencode('ARPON arquitectura — tu consulta') . '" style="display:inline-block;padding:14px 26px;background:#141414;color:#F0EFEC;border-radius:40px;' . $f . 'font-size:15px;font-weight:bold;text-decoration:none;">Responderle a ' . $e($nombre) . '</a></td></tr>'
       . '</table></div>';

/* Se manda con el conector de correo del estudio (Apps Script con la cuenta arpon.arq@gmail.com), el mismo que usa la app.
   La dirección y el código secreto están en la configuración privada del servidor, nunca en este repositorio. */
function mandar_por_conector(string $para, string $asunto, string $html, string $texto): bool {
    $ruta = dirname(__DIR__, 3) . '/storagedir/arpon-privado/config.php';
    if (!@is_file($ruta)) return false;
    $c = require $ruta;
    $url = (string)($c['google_correo_url'] ?? '');
    $secreto = (string)($c['google_secreto'] ?? '');
    if ($url === '' || $secreto === '' || !function_exists('curl_init')) return false;
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode(['secreto' => $secreto, 'accion' => 'enviar', 'para' => $para, 'asunto' => $asunto,
                                           'html' => $html, 'texto' => $texto], JSON_UNESCAPED_UNICODE),
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_TIMEOUT => 12,
        CURLOPT_CONNECTTIMEOUT => 6,
    ]);
    $cuerpo = curl_exec($ch);
    curl_close($ch);
    $r = json_decode((string)$cuerpo, true);
    return is_array($r) && !empty($r['ok']);
}

try {
    $ok = mandar_por_conector(DESTINO, $asunto, $html, $texto);
} catch (Throwable $err) {
    $ok = false;
}
if (!$ok) {
    responder(502, ['ok' => false, 'error' => 'correo']);
}

/* Aviso al instante en la app del estudio (notificación al celular, sin IA). Si falla, la consulta igual ya está en el correo. */
function avisar_a_la_app(array $datos): void {
    $ruta = dirname(__DIR__, 3) . '/storagedir/arpon-privado/config.php';
    if (!@is_file($ruta) || !function_exists('curl_init')) return;
    $c = require $ruta;
    $secreto = (string)($c['google_secreto'] ?? '');
    if ($secreto === '') return;
    $ch = curl_init('https://app.arponarquitectura.com.ar/api/consulta_web.php');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode(['secreto' => $secreto] + $datos, JSON_UNESCAPED_UNICODE),
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 6,
        CURLOPT_CONNECTTIMEOUT => 3,
    ]);
    curl_exec($ch);
    curl_close($ch);
}
try {
    avisar_a_la_app(['nombre' => $nombre, 'tipo' => $tipo, 'ubicacion' => $ubicacion, 'superficie' => $superficie]);
} catch (Throwable $err) {
}

responder(200, ['ok' => true]);
