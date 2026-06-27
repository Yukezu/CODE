<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';
include_once '../objects/payment.php';

$database = new Database();
$db = $database->getConnection();

$pay = new Payment($db);

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->member_id) && !empty($data->amount)){
    $pay->member_id      = $data->member_id;
    $pay->amount         = $data->amount;
    $pay->payment_date   = isset($data->payment_date) ? $data->payment_date : date('Y-m-d');
    $pay->payment_method = $data->payment_method;
    $pay->status         = isset($data->status) ? $data->status : 'Paid';

    if($pay->create()){
        http_response_code(201);
        echo json_encode(array("message" => "Payment was recorded."));
    } else {
        http_response_code(503);
        echo json_encode(array("message" => "Unable to record payment."));
    }
} else {
    http_response_code(400);
    echo json_encode(array("message" => "Unable to record payment. Data is incomplete."));
}
?>