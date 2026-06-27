<?php
// Quick login test
header("Content-Type: application/json");

include_once 'config/database.php';
include_once 'objects/user.php';

$database = new Database();
$db = $database->getConnection();

$user = new User($db);

// Try admin / admin123
$user->user_name = 'admin';
$user->password  = 'admin123';

if($user->userExist()){
    echo json_encode(array(
        "status" => "SUCCESS",
        "message" => "Login works! Admin user found.",
        "first_name" => $user->first_name,
        "last_name" => $user->last_name
    ));
} else {
    echo json_encode(array(
        "status" => "FAILED",
        "message" => "Admin user not found or password mismatch"
    ));
}
?>