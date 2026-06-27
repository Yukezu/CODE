<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once 'config/database.php';
include_once 'objects/user.php';

$database = new Database();
$db = $database->getConnection();

$user = new User($db);

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->user_name) && !empty($data->password)){
    $user->user_name = $data->user_name;
    $user->password  = $data->password;

    if($user->userExist()){
        http_response_code(201);
        echo json_encode(array(
            "message"     => "Log-In Successful",
            "user_name"   => $user->user_name,
            "first_name"  => $user->first_name,
            "last_name"   => $user->last_name,
            "user_type_id"=> $user->user_type_id
        ));
    } else {
        http_response_code(503);
        echo json_encode(array("message" => "Log-In Failed!"));
    }
} else {
    http_response_code(400);
    echo json_encode(array("message" => "Unable to log-in. Data is incomplete."));
}
?>