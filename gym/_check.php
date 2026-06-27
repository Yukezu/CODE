<?php
$content = file_get_contents('http://127.0.0.1/gymness/gym/app/members/create-mem.js');
if (!$content) { echo "FAIL: no content\n"; exit; }
echo "size: " . strlen($content) . "\n\n";
$lines = explode("\n", $content);
foreach ($lines as $i => $line) {
    if (strpos($line, 'read-member-button') !== false) {
        echo ($i+1) . ": " . trim($line) . "\n";
    }
}
?>