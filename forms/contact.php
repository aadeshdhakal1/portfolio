<?php
// This endpoint is not used by the static Formspree contact form.
// The live contact form posts directly to Formspree.
http_response_code(404);
header('Content-Type: text/plain; charset=UTF-8');
echo 'Not found.';
?>
