<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../config/database.php';
include_once '../objects/attendance.php';

$database = new Database();
$db = $database->getConnection();

$att = new Attendance($db);

$keywords = isset($_GET['s']) ? $_GET['s'] : "";

$stmt = $att->search($keywords);
$num = $stmt->rowCount();

if($num > 0){
    $arr = array();
    $arr["records"] = array();
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)){
        array_push($arr["records"], $row);
    }
    http_response_code(200);
    echo json_encode($arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "No attendance records found."));
}
?>