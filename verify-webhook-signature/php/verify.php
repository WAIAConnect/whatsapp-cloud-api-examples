<?php
// Verify the X-Connect-Signature-256 header of a WAIA Connect webhook delivery.
// Scheme (https://waiaconnect.com/en/docs/verify-signature):
//   X-Connect-Signature-256: sha256=HMAC_SHA256(secret, "<X-Connect-Timestamp>.<raw body>")

const CONNECT_MAX_AGE_SECONDS = 300; // reject deliveries older than 5 minutes (anti-replay)

/**
 * @param string   $secret    your endpoint's whsec_… secret
 * @param string   $timestamp the X-Connect-Timestamp header (unix seconds)
 * @param string   $rawBody   the EXACT bytes received: file_get_contents('php://input')
 * @param string   $signature the X-Connect-Signature-256 header
 * @param int|null $now       current unix time (injectable for tests)
 */
function connect_verify_signature(string $secret, string $timestamp, string $rawBody, string $signature, ?int $now = null): bool
{
    if ($secret === '' || $timestamp === '' || $signature === '' || !ctype_digit($timestamp)) {
        return false;
    }
    $now = $now ?? time();
    if (abs($now - (int) $timestamp) > CONNECT_MAX_AGE_SECONDS) {
        return false;
    }
    $expected = 'sha256=' . hash_hmac('sha256', $timestamp . '.' . $rawBody, $secret);
    return hash_equals($expected, $signature); // constant-time compare
}
