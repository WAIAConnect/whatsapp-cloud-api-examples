<?php
require __DIR__ . '/verify.php';

$v = json_decode(file_get_contents(__DIR__ . '/../test-vector.json'), true);
$now = (int) $v['timestamp'] + 10;
$failures = 0;

function check(string $name, bool $got, bool $want): void
{
    global $failures;
    if ($got === $want) {
        echo "ok   - $name\n";
    } else {
        echo "FAIL - $name\n";
        $failures++;
    }
}

check('accepts the known test vector', connect_verify_signature($v['secret'], $v['timestamp'], $v['rawBody'], $v['expectedSignature'], $now), true);
check('rejects a tampered body', connect_verify_signature($v['secret'], $v['timestamp'], str_replace('hello', 'hellO', $v['rawBody']), $v['expectedSignature'], $now), false);
check('rejects a wrong secret', connect_verify_signature('whsec_wrong', $v['timestamp'], $v['rawBody'], $v['expectedSignature'], $now), false);
check('rejects a delivery older than 5 minutes', connect_verify_signature($v['secret'], $v['timestamp'], $v['rawBody'], $v['expectedSignature'], (int) $v['timestamp'] + 301), false);
check('rejects a missing signature', connect_verify_signature($v['secret'], $v['timestamp'], $v['rawBody'], '', $now), false);

exit($failures === 0 ? 0 : 1);
