<?php
class Payment{
    private $conn;

    public $id;
    public $member_id;
    public $member_name;
    public $plan_name;
    public $amount;
    public $payment_date;
    public $payment_method;
    public $status;

    public function __construct($db){
        $this->conn = $db;
    }

    function readAll(){
        $query = "SELECT p.id, p.member_id, m.member_no, m.first_name, m.last_name,
                          pl.plan_name, p.amount, p.payment_date, p.payment_method, p.status
                  FROM payments p
                  LEFT JOIN members m ON p.member_id = m.id
                  LEFT JOIN plans pl ON m.plan_id = pl.id
                  ORDER BY p.payment_date DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    function create(){
        $query = "INSERT INTO payments SET member_id=:member_id, amount=:amount, payment_date=:payment_date, payment_method=:payment_method, status=:status";
        $stmt = $this->conn->prepare($query);

        $this->member_id      = htmlspecialchars(strip_tags($this->member_id));
        $this->amount         = htmlspecialchars(strip_tags($this->amount));
        $this->payment_date   = htmlspecialchars(strip_tags($this->payment_date));
        $this->payment_method = htmlspecialchars(strip_tags($this->payment_method));
        $this->status         = htmlspecialchars(strip_tags($this->status));

        $stmt->bindParam(":member_id",      $this->member_id);
        $stmt->bindParam(":amount",         $this->amount);
        $stmt->bindParam(":payment_date",   $this->payment_date);
        $stmt->bindParam(":payment_method", $this->payment_method);
        $stmt->bindParam(":status",         $this->status);

        if($stmt->execute()){
            return true;
        }
        return false;
    }

    function delete(){
        $query = "DELETE FROM payments WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);
        if($stmt->execute()){
            return true;
        }
        return false;
    }

    function readPaging($from_record, $records_per_page){
        $query = "SELECT p.id, p.member_id, m.member_no, m.first_name, m.last_name,
                          pl.plan_name, p.amount, p.payment_date, p.payment_method, p.status
                  FROM payments p
                  LEFT JOIN members m ON p.member_id = m.id
                  LEFT JOIN plans pl ON m.plan_id = pl.id
                  ORDER BY p.payment_date DESC LIMIT ?, ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $from_record, PDO::PARAM_INT);
        $stmt->bindParam(2, $records_per_page, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt;
    }

    function count(){
        $query = "SELECT COUNT(*) as total_rows FROM payments";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row['total_rows'];
    }

    function search($keywords){
        $query = "SELECT p.id, p.member_id, m.member_no, m.first_name, m.last_name,
                          pl.plan_name, p.amount, p.payment_date, p.payment_method, p.status
                  FROM payments p
                  LEFT JOIN members m ON p.member_id = m.id
                  LEFT JOIN plans pl ON m.plan_id = pl.id
                  WHERE m.member_no LIKE ? OR m.first_name LIKE ? OR p.payment_method LIKE ?
                        OR p.status LIKE ?
                  ORDER BY p.payment_date DESC";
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