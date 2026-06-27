<?php
// Detailed diagnostic test
header("Content-Type: text/plain");

echo "=== GYM DATABASE CONNECTION TEST ===\n\n";

// Step 1: Try to connect
echo "Step 1: Testing connection to MySQL...\n";
try {
    $pdo = new PDO("mysql:host=127.0.0.1;dbname=gym_db", "root", "");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "✅ Connected to gym_db successfully!\n\n";
} catch (PDOException $e) {
    echo "❌ Connection FAILED: " . $e->getMessage() . "\n\n";

    // Try without database name to see if MySQL is running
    echo "Step 1b: Testing connection to MySQL server only...\n";
    try {
        $pdo2 = new PDO("mysql:host=127.0.0.1", "root", "");
        echo "✅ MySQL server is running!\n";

        // List databases
        $stmt = $pdo2->query("SHOW DATABASES");
        echo "\nDatabases available:\n";
        while ($row = $stmt->fetch()) {
            echo "  - " . $row[0] . "\n";
        }
    } catch (PDOException $e2) {
        echo "❌ MySQL server not reachable: " . $e2->getMessage() . "\n";
        echo "\nMake sure XAMPP MySQL is RUNNING!\n";
        die();
    }
    die();
}

// Step 2: Check users table
echo "Step 2: Checking users table...\n";
try {
    $stmt = $pdo->query("SHOW TABLES LIKE 'users'");
    if ($stmt->rowCount() > 0) {
        echo "✅ Users table exists!\n\n";
    } else {
        echo "❌ Users table does NOT exist!\n";
        echo "Run this SQL in SQLyog:\n";
        echo "USE gym_db;\n";
        echo "CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, user_name VARCHAR(50), first_name VARCHAR(50), last_name VARCHAR(50), user_type_id INT, password VARCHAR(50));\n";
        die();
    }
} catch (PDOException $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
    die();
}

// Step 3: List users
echo "Step 3: Listing all users...\n";
$stmt = $pdo->query("SELECT id, user_name, password, user_type_id FROM users");
while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    echo "  ID: " . $row['id'] . " | User: " . $row['user_name'] . " | Pass: " . $row['password'] . " | Type: " . $row['user_type_id'] . "\n";
}

// Step 4: Test login query
echo "\nStep 4: Testing login query for 'admin' / 'admin123'...\n";
$stmt = $pdo->prepare("SELECT * FROM users WHERE user_name=? AND password=? LIMIT 1");
$stmt->execute(['admin', 'admin123']);
$num = $stmt->rowCount();

if ($num > 0) {
    echo "✅ Login query returns " . $num . " row(s) - LOGIN SHOULD WORK!\n";
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    echo "User found: " . $user['first_name'] . " " . $user['last_name'] . "\n";
} else {
    echo "❌ Login query returns 0 rows - LOGIN WILL FAIL!\n";
    echo "Check if password 'admin123' matches exactly.\n";
}

echo "\n=== TEST COMPLETE ===\n";
?>