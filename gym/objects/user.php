<?php
class User{
    private $conn;

    public $user_name;
    public $first_name;
    public $last_name;
    public $user_type_id;
    public $password;

    public function __construct($db){
        $this->conn = $db;
    }

    function userExist(){
        $query = "SELECT * FROM users WHERE user_name=? AND password=? LIMIT 1";
        $stmt = $this->conn->prepare($query);

        $this->user_name = htmlspecialchars(strip_tags($this->user_name));
        $this->password  = htmlspecialchars(strip_tags($this->password));

        $stmt->bindParam(1, $this->user_name);
        $stmt->bindParam(2, $this->password);

        $stmt->execute();
        $num = $stmt->rowCount();

        if($num > 0){
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            $this->user_name  = $row['user_name'];
            $this->first_name = $row['first_name'];
            $this->last_name  = $row['last_name'];
            $this->user_type_id = $row['user_type_id'];
            return true;
        }
        return false;
    }
}
?>