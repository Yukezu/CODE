<?php
class Member{
    private $conn;

    public $id;
    public $member_no;
    public $first_name;
    public $last_name;
    public $gender;
    public $birthdate;
    public $email;
    public $mobile;
    public $address;
    public $plan_id;
    public $plan_name;
    public $membership_date;
    public $expiry_date;
    public $status;

    public function __construct($db){
        $this->conn = $db;
    }

    // read all
    function readAll(){
        $query = "SELECT m.id, m.member_no, m.first_name, m.last_name, m.gender, m.birthdate,
                          m.email, m.mobile, m.address, m.plan_id, p.plan_name, m.membership_date,
                          m.expiry_date, m.status
                  FROM members m
                  LEFT JOIN plans p ON m.plan_id = p.id
                  ORDER BY m.membership_date DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    // read one
    function readOne(){
        $query = "SELECT m.id, m.member_no, m.first_name, m.last_name, m.gender, m.birthdate,
                          m.email, m.mobile, m.address, m.plan_id, p.plan_name, m.membership_date,
                          m.expiry_date, m.status
                  FROM members m
                  LEFT JOIN plans p ON m.plan_id = p.id
                  WHERE m.id = ?
                  LIMIT 0,1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        $this->member_no       = $row['member_no'];
        $this->first_name      = $row['first_name'];
        $this->last_name       = $row['last_name'];
        $this->gender          = $row['gender'];
        $this->birthdate       = $row['birthdate'];
        $this->email           = $row['email'];
        $this->mobile          = $row['mobile'];
        $this->address         = $row['address'];
        $this->plan_id         = $row['plan_id'];
        $this->plan_name       = $row['plan_name'];
        $this->membership_date = $row['membership_date'];
        $this->expiry_date     = $row['expiry_date'];
        $this->status          = $row['status'];
    }

    // create
    function create(){
        $query = "INSERT INTO members SET
                    member_no=:member_no, first_name=:first_name, last_name=:last_name,
                    gender=:gender, birthdate=:birthdate, email=:email, mobile=:mobile,
                    address=:address, plan_id=:plan_id, membership_date=:membership_date,
                    expiry_date=:expiry_date, status=:status";

        $stmt = $this->conn->prepare($query);

        $this->member_no       = htmlspecialchars(strip_tags($this->member_no));
        $this->first_name      = htmlspecialchars(strip_tags($this->first_name));
        $this->last_name       = htmlspecialchars(strip_tags($this->last_name));
        $this->gender          = htmlspecialchars(strip_tags($this->gender));
        $this->birthdate       = htmlspecialchars(strip_tags($this->birthdate));
        $this->email           = htmlspecialchars(strip_tags($this->email));
        $this->mobile          = htmlspecialchars(strip_tags($this->mobile));
        $this->address         = htmlspecialchars(strip_tags($this->address));
        $this->plan_id         = htmlspecialchars(strip_tags($this->plan_id));
        $this->membership_date = htmlspecialchars(strip_tags($this->membership_date));
        $this->expiry_date     = htmlspecialchars(strip_tags($this->expiry_date));
        $this->status          = htmlspecialchars(strip_tags($this->status));

        $stmt->bindParam(":member_no",       $this->member_no);
        $stmt->bindParam(":first_name",      $this->first_name);
        $stmt->bindParam(":last_name",       $this->last_name);
        $stmt->bindParam(":gender",          $this->gender);
        $stmt->bindParam(":birthdate",       $this->birthdate);
        $stmt->bindParam(":email",           $this->email);
        $stmt->bindParam(":mobile",          $this->mobile);
        $stmt->bindParam(":address",         $this->address);
        $stmt->bindParam(":plan_id",         $this->plan_id);
        $stmt->bindParam(":membership_date", $this->membership_date);
        $stmt->bindParam(":expiry_date",     $this->expiry_date);
        $stmt->bindParam(":status",          $this->status);

        if($stmt->execute()){
            return true;
        }
        return false;
    }

    // update
    function update(){
        $query = "UPDATE members SET
                    member_no=:member_no, first_name=:first_name, last_name=:last_name,
                    gender=:gender, birthdate=:birthdate, email=:email, mobile=:mobile,
                    address=:address, plan_id=:plan_id, membership_date=:membership_date,
                    expiry_date=:expiry_date, status=:status
                  WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        $this->member_no       = htmlspecialchars(strip_tags($this->member_no));
        $this->first_name      = htmlspecialchars(strip_tags($this->first_name));
        $this->last_name       = htmlspecialchars(strip_tags($this->last_name));
        $this->gender          = htmlspecialchars(strip_tags($this->gender));
        $this->birthdate       = htmlspecialchars(strip_tags($this->birthdate));
        $this->email           = htmlspecialchars(strip_tags($this->email));
        $this->mobile          = htmlspecialchars(strip_tags($this->mobile));
        $this->address         = htmlspecialchars(strip_tags($this->address));
        $this->plan_id         = htmlspecialchars(strip_tags($this->plan_id));
        $this->membership_date = htmlspecialchars(strip_tags($this->membership_date));
        $this->expiry_date     = htmlspecialchars(strip_tags($this->expiry_date));
        $this->status          = htmlspecialchars(strip_tags($this->status));
        $this->id              = htmlspecialchars(strip_tags($this->id));

        $stmt->bindParam(":member_no",       $this->member_no);
        $stmt->bindParam(":first_name",      $this->first_name);
        $stmt->bindParam(":last_name",       $this->last_name);
        $stmt->bindParam(":gender",          $this->gender);
        $stmt->bindParam(":birthdate",       $this->birthdate);
        $stmt->bindParam(":email",           $this->email);
        $stmt->bindParam(":mobile",          $this->mobile);
        $stmt->bindParam(":address",         $this->address);
        $stmt->bindParam(":plan_id",         $this->plan_id);
        $stmt->bindParam(":membership_date", $this->membership_date);
        $stmt->bindParam(":expiry_date",     $this->expiry_date);
        $stmt->bindParam(":status",          $this->status);
        $stmt->bindParam(":id",              $this->id);

        if($stmt->execute()){
            return true;
        }
        return false;
    }

    // delete
    function delete(){
        $query = "DELETE FROM members WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);

        if($stmt->execute()){
            return true;
        }
        return false;
    }

    // read paging
    function readPaging($from_record, $records_per_page){
        $query = "SELECT m.id, m.member_no, m.first_name, m.last_name, m.gender, m.birthdate,
                          m.email, m.mobile, m.address, m.plan_id, p.plan_name, m.membership_date,
                          m.expiry_date, m.status
                  FROM members m
                  LEFT JOIN plans p ON m.plan_id = p.id
                  ORDER BY m.id ASC
                  LIMIT ?, ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $from_record, PDO::PARAM_INT);
        $stmt->bindParam(2, $records_per_page, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt;
    }

    // count
    function count(){
        $query = "SELECT COUNT(*) as total_rows FROM members";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row['total_rows'];
    }

    // search
    function search($keywords){
        $query = "SELECT m.id, m.member_no, m.first_name, m.last_name, m.gender, m.birthdate,
                          m.email, m.mobile, m.address, m.plan_id, p.plan_name, m.membership_date,
                          m.expiry_date, m.status
                  FROM members m
                  LEFT JOIN plans p ON m.plan_id = p.id
                  WHERE m.member_no LIKE ? OR m.first_name LIKE ? OR m.last_name LIKE ?
                        OR m.email LIKE ? OR p.plan_name LIKE ?
                  ORDER BY m.id DESC";
        $stmt = $this->conn->prepare($query);

        $keywords = htmlspecialchars(strip_tags($keywords));
        $search = "%{$keywords}%";

        $stmt->bindParam(1, $search);
        $stmt->bindParam(2, $search);
        $stmt->bindParam(3, $search);
        $stmt->bindParam(4, $search);
        $stmt->bindParam(5, $search);

        $stmt->execute();
        return $stmt;
    }
}
?>