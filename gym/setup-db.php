<?php
require_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

// Drop existing tables if any (in reverse order due to FKs)
$tables = ['payments', 'attendance', 'members', 'plans'];
foreach ($tables as $t) {
    try {
        $db->exec("DROP TABLE IF EXISTS $t");
        echo "Dropped $t\n";
    } catch (Exception $e) {
        echo "Skip $t: " . $e->getMessage() . "\n";
    }
}

// Create tables
$queries = [
    "plans" => "CREATE TABLE plans (
        id INT AUTO_INCREMENT PRIMARY KEY,
        plan_name VARCHAR(100) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        duration_months INT NOT NULL,
        description TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",
    "members" => "CREATE TABLE members (
        id INT AUTO_INCREMENT PRIMARY KEY,
        member_no VARCHAR(50) UNIQUE NOT NULL,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        gender ENUM('Male','Female','Other') NOT NULL,
        birthdate DATE,
        mobile VARCHAR(20),
        email VARCHAR(100),
        address TEXT,
        plan_id INT,
        membership_date DATE,
        expiry_date DATE,
        status ENUM('Active','Expired','Suspended') DEFAULT 'Active',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (plan_id) REFERENCES plans(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",
    "attendance" => "CREATE TABLE attendance (
        id INT AUTO_INCREMENT PRIMARY KEY,
        member_id INT NOT NULL,
        date DATE NOT NULL,
        check_in TIME NOT NULL,
        check_out TIME,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",
    "payments" => "CREATE TABLE payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        member_id INT NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        payment_date DATE NOT NULL,
        payment_method ENUM('Cash','Credit Card','Debit Card','GCash','Bank Transfer') DEFAULT 'Cash',
        status ENUM('Paid','Pending','Failed') DEFAULT 'Paid',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4"
];

foreach ($queries as $name => $sql) {
    try {
        $db->exec($sql);
        echo "Created $name\n";
    } catch (Exception $e) {
        echo "FAIL $name: " . $e->getMessage() . "\n";
    }
}

// Insert sample data
$samples = [
    "INSERT INTO plans (plan_name, price, duration_months, description) VALUES
        ('Monthly Basic', 1500.00, 1, 'Basic monthly membership'),
        ('Quarterly Standard', 4000.00, 3, '3-month standard membership'),
        ('Annual Premium', 12000.00, 12, '1-year premium membership with all perks'),
        ('Day Pass', 150.00, 1, 'Single day access')"
];

foreach ($samples as $sql) {
    try {
        $db->exec($sql);
        echo "Inserted sample plans\n";
    } catch (Exception $e) {
        echo "FAIL insert: " . $e->getMessage() . "\n";
    }
}

echo "\nDone!\n";
?>