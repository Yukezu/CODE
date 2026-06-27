<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';
include_once '../objects/plan.php';

$database = new Database();
$db = $database->getConnection();

$plan = new Plan($db);

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->plan_name) && !empty($data->price)){
    $plan->plan_name       = $data->plan_name;
    $plan->duration_months = $data->duration_months;
    $plan->price           = $data->price;
    $plan->description     = $data->description;

    if($plan->create()){
        http_response_code(201);
        echo json_encode(array("message" => "Plan was created."));
    } else {
        http_response_code(503);
        echo json_encode(array("message" => "Unable to create plan."));
    }
} else {
    http_response_code(400);
    echo json_encode(array("message" => "Unable to create plan. Data is incomplete."));
}
?>