<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../config/database.php';
include_once '../objects/member.php';

$database = new Database();
$db = $database->getConnection();

$member = new Member($db);

$keywords = isset($_GET['s']) ? $_GET['s'] : "";

$stmt = $member->search($keywords);
$num = $stmt->rowCount();

if($num > 0){
    $arr = array();
    $arr["records"] = array();

    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)){
        $item = array(
            "id"              => $row['id'],
            "member_no"       => $row['member_no'],
            "first_name"      => $row['first_name'],
            "last_name"       => $row['last_name'],
            "gender"          => $row['gender'],
            "plan_name"       => $row['plan_name'],
            "email"           => $row['email'],
            "mobile"          => $row['mobile'],
            "membership_date" => $row['membership_date'],
            "expiry_date"     => $row['expiry_date'],
            "status"          => $row['status']
        );
        array_push($arr["records"], $item);
    }
    http_response_code(200);
    echo json_encode($arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "No members found."));
}
?>