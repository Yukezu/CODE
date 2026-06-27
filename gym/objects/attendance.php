<?php
class Attendance{
    private $conn;

    public $id;
    public $member_id;
    public $member_name;
    public $check_in;
    public $check_out;
    public $date;

    public function __construct($db){
        $this->conn = $db;
    }

    function readAll(){
        $query = "SELECT a.id, a.member_id, m.member_no, m.first_name, m.last_name,
                          a.date, a.check_in, a.check_out
                  FROM attendance a
                  LEFT JOIN members m ON a.member_id = m.id
                  ORDER BY a.date DESC, a.check_in DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    function create(){
        $query = "INSERT INTO attendance SET member_id=:member_id, date=:date, check_in=:check_in, check_out=:check_out";
        $stmt = $this->conn->prepare($query);

        $this->member_id = htmlspecialchars(strip_tags($this->member_id));
        $this->date      = htmlspecialchars(strip_tags($this->date));
        $this->check_in  = htmlspecialchars(strip_tags($this->check_in));
        $this->check_out = htmlspecialchars(strip_tags($this->check_out));

        $stmt->bindParam(":member_id", $this->member_id);
        $stmt->bindParam(":date",      $this->date);
        $stmt->bindParam(":check_in",  $this->check_in);
        $stmt->bindParam(":check_out", $this->check_out);

        if($stmt->execute()){
            return true;
        }
        return false;
    }

    function delete(){
        $query = "DELETE FROM attendance WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);
        if($stmt->execute()){
            return true;
        }
        return false;
    }

    function readPaging($from_record, $records_per_page){
        $query = "SELECT a.id, a.member_id, m.member_no, m.first_name, m.last_name,
                          a.date, a.check_in, a.check_out
                  FROM attendance a
                  LEFT JOIN members m ON a.member_id = m.id
                  ORDER BY a.date DESC LIMIT ?, ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $from_record, PDO::PARAM_INT);
        $stmt->bindParam(2, $records_per_page, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt;
    }

    function count(){
        $query = "SELECT COUNT(*) as total_rows FROM attendance";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row['total_rows'];
    }

    function search($keywords){
        $query = "SELECT a.id, a.member_id, m.member_no, m.first_name, m.last_name,
                          a.date, a.check_in, a.check_out
                  FROM attendance a
                  LEFT JOIN members m ON a.member_id = m.id
                  WHERE m.member_no LIKE ? OR m.first_name LIKE ? OR m.last_name LIKE ?
                        OR a.date LIKE ?
                  ORDER BY a.date DESC";
        $stmt = $this->conn->prepare($query);

        $keywords = htmlspecialchars(strip_tags($keywords));
        $search = "%{$keywords}%";

        $stmt->bindParam(1, $search);
        $stmt->bindParam(2, $search);
        $stmt->bindParam(3, $search);
        $stmt->bindParam(4, $search);

        $stmt->execute();
        return $stmt;
    }
}
?>