<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';
include_once '../objects/attendance.php';

$database = new Database();
$db = $database->getConnection();

$att = new Attendance($db);

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->member_id) && !empty($data->date)){
    $att->member_id = $data->member_id;
    $att->date      = $data->date;
    $att->check_in  = isset($data->check_in) ? $data->check_in : date('H:i:s');
    $att->check_out = isset($data->check_out) ? $data->check_out : null;

    if($att->create()){
        http_response_code(201);
        echo json_encode(array("message" => "Attendance was recorded."));
    } else {
        http_response_code(503);
        echo json_encode(array("message" => "Unable to record attendance."));
    }
} else {
    http_response_code(400);
    echo json_encode(array("message" => "Unable to record attendance. Data is incomplete."));
}
?>