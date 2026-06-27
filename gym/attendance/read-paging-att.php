<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../config/database.php';
include_once '../objects/attendance.php';

$database = new Database();
$db = $database->getConnection();

$att = new Attendance($db);

$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$records_per_page = isset($_GET['records_per_page']) ? (int)$_GET['records_per_page'] : 5;
$from_record = ($records_per_page * $page) - $records_per_page;

$stmt = $att->readPaging($from_record, $records_per_page);
$num = $stmt->rowCount();

if($num > 0){
    $arr = array();
    $arr["records"] = array();
    $arr["paging"] = array();

    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)){
        array_push($arr["records"], $row);
    }

    $total_rows = $att->count();
    $total_pages = ceil($total_rows / $records_per_page);

    $arr["paging"] = array(
        "current_page"     => $page,
        "records_per_page" => $records_per_page,
        "total_records"    => $total_rows,
        "total_pages"      => $total_pages
    );

    http_response_code(200);
    echo json_encode($arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "No attendance records found."));
}
?>