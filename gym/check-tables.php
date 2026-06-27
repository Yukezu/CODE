<?php
require_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

$query = "SHOW TABLES FROM gym_db";
$stmt = $db->prepare($query);
$stmt->execute();

echo "Tables in gym_db:\n";
while ($row = $stmt->fetch(PDO::FETCH_NUM)) {
    echo "- " . $row[0] . "\n";
}
?>