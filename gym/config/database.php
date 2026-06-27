<?php
class Database{

    // specify your own database credentials
    // LOCALHOST (PC/Laptop)
    private $host = "127.0.0.1";
    private $db_name = "gym_db";
    private $username = "root";
    private $password = "";

    // SMARTERASP CLOUD (for deployment)
    // Update these values when deploying:
    // private $host = "mysql5046.site4now.net";
    // private $db_name = "db_YOURID_gym";
    // private $username = "YOURID_gym";
    // private $password = "your_password";

    public $conn;

    public function getConnection(){
        $this->conn = null;

        try{
            $this->conn = new PDO("mysql:host=" . $this->host . ";dbname=" . $this->db_name, $this->username, $this->password);
            $this->conn->exec("set names utf8");
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        }catch(PDOException $exception){
            die("Database Connection Error: " . $exception->getMessage());
        }

        return $this->conn;
    }
}
?>