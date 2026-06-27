<?php
class Plan{
    private $conn;

    public $id;
    public $plan_name;
    public $duration_months;
    public $price;
    public $description;

    public function __construct($db){
        $this->conn = $db;
    }

    function readAll(){
        $query = "SELECT id, plan_name, duration_months, price, description
                  FROM plans
                  ORDER BY price ASC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    function readOne(){
        $query = "SELECT id, plan_name, duration_months, price, description
                  FROM plans WHERE id = ? LIMIT 0,1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        $this->plan_name      = $row['plan_name'];
        $this->duration_months= $row['duration_months'];
        $this->price          = $row['price'];
        $this->description    = $row['description'];
    }

    function create(){
        $query = "INSERT INTO plans SET plan_name=:plan_name, duration_months=:duration_months, price=:price, description=:description";
        $stmt = $this->conn->prepare($query);

        $this->plan_name       = htmlspecialchars(strip_tags($this->plan_name));
        $this->duration_months = htmlspecialchars(strip_tags($this->duration_months));
        $this->price           = htmlspecialchars(strip_tags($this->price));
        $this->description     = htmlspecialchars(strip_tags($this->description));

        $stmt->bindParam(":plan_name",       $this->plan_name);
        $stmt->bindParam(":duration_months", $this->duration_months);
        $stmt->bindParam(":price",           $this->price);
        $stmt->bindParam(":description",     $this->description);

        if($stmt->execute()){
            return true;
        }
        return false;
    }

    function update(){
        $query = "UPDATE plans SET plan_name=:plan_name, duration_months=:duration_months, price=:price, description=:description WHERE id=:id";
        $stmt = $this->conn->prepare($query);

        $this->plan_name       = htmlspecialchars(strip_tags($this->plan_name));
        $this->duration_months = htmlspecialchars(strip_tags($this->duration_months));
        $this->price           = htmlspecialchars(strip_tags($this->price));
        $this->description     = htmlspecialchars(strip_tags($this->description));
        $this->id              = htmlspecialchars(strip_tags($this->id));

        $stmt->bindParam(":plan_name",       $this->plan_name);
        $stmt->bindParam(":duration_months", $this->duration_months);
        $stmt->bindParam(":price",           $this->price);
        $stmt->bindParam(":description",     $this->description);
        $stmt->bindParam(":id",              $this->id);

        if($stmt->execute()){
            return true;
        }
        return false;
    }

    function delete(){
        $query = "DELETE FROM plans WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);

        if($stmt->execute()){
            return true;
        }
        return false;
    }

    function readPaging($from_record, $records_per_page){
        $query = "SELECT id, plan_name, duration_months, price, description
                  FROM plans ORDER BY price ASC LIMIT ?, ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $from_record, PDO::PARAM_INT);
        $stmt->bindParam(2, $records_per_page, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt;
    }

    function count(){
        $query = "SELECT COUNT(*) as total_rows FROM plans";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row['total_rows'];
    }

    function search($keywords){
        $query = "SELECT id, plan_name, duration_months, price, description
                  FROM plans WHERE plan_name LIKE ? OR description LIKE ?
                  ORDER BY price ASC";
        $stmt = $this->conn->prepare($query);

        $keywords = htmlspecialchars(strip_tags($keywords));
        $search = "%{$keywords}%";

        $stmt->bindParam(1, $search);
        $stmt->bindParam(2, $search);

        $stmt->execute();
        return $stmt;
    }
}
?>