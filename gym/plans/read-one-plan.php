<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../config/database.php';
include_once '../objects/plan.php';

$database = new Database();
$db = $database->getConnection();

$plan = new Plan($db);
$plan->id = isset($_GET['id']) ? $_GET['id'] : die();
$plan->readOne();

if($plan->plan_name != null){
    $arr = array(
        "id"               => $plan->id,
        "plan_name"        => $plan->plan_name,
        "duration_months"  => $plan->duration_months,
        "price"            => $plan->price,
        "description"      => $plan->description
    );
    http_response_code(200);
    echo json_encode($arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "Plan does not exist."));
}
?>