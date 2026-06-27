<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../config/database.php';
include_once '../objects/member.php';

$database = new Database();
$db = $database->getConnection();

$member = new Member($db);
$member->id = isset($_GET['id']) ? $_GET['id'] : die();

$member->readOne();

if($member->first_name != null){
    $arr = array(
        "id"              => $member->id,
        "member_no"       => $member->member_no,
        "first_name"      => $member->first_name,
        "last_name"       => $member->last_name,
        "gender"          => $member->gender,
        "birthdate"       => $member->birthdate,
        "email"           => $member->email,
        "mobile"          => $member->mobile,
        "address"         => $member->address,
        "plan_id"         => $member->plan_id,
        "plan_name"       => $member->plan_name,
        "membership_date" => $member->membership_date,
        "expiry_date"     => $member->expiry_date,
        "status"          => $member->status
    );
    http_response_code(200);
    echo json_encode($arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "Member does not exist."));
}
?>