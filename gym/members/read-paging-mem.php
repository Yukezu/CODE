<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../config/database.php';
include_once '../objects/member.php';

$database = new Database();
$db = $database->getConnection();

$member = new Member($db);

$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$records_per_page = isset($_GET['records_per_page']) ? (int)$_GET['records_per_page'] : 5;
$from_record = ($records_per_page * $page) - $records_per_page;

$stmt = $member->readPaging($from_record, $records_per_page);
$num = $stmt->rowCount();

if($num > 0){
    $members_arr = array();
    $members_arr["records"] = array();
    $members_arr["paging"] = array();

    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)){
        $item = array(
            "id"              => $row['id'],
            "member_no"       => $row['member_no'],
            "first_name"      => $row['first_name'],
            "last_name"       => $row['last_name'],
            "gender"          => $row['gender'],
            "birthdate"       => $row['birthdate'],
            "email"           => $row['email'],
            "mobile"          => $row['mobile'],
            "address"         => $row['address'],
            "plan_id"         => $row['plan_id'],
            "plan_name"       => $row['plan_name'],
            "membership_date" => $row['membership_date'],
            "expiry_date"     => $row['expiry_date'],
            "status"          => $row['status']
        );
        array_push($members_arr["records"], $item);
    }

    $total_rows = $member->count();
    $total_pages = ceil($total_rows / $records_per_page);

    $members_arr["paging"] = array(
        "current_page"     => $page,
        "records_per_page" => $records_per_page,
        "total_records"    => $total_rows,
        "total_pages"      => $total_pages
    );

    http_response_code(200);
    echo json_encode($members_arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "No members found."));
}
?>