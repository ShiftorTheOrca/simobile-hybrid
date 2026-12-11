<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
$servername = "localhost";
$username = "hybrid_160423030";
$password = "ubaya";
$dbname = "hybrid_160423030";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
extract($_POST);
$stmt = $conn->prepare(
"SELECT * FROM sim_user WHERE username=? AND password=?");

$stmt->bind_param("ss", $username, $password);
if ($stmt->execute()) {
    $result = $stmt->get_result();
    if ($result->num_rows > 0){
        $row = $result->fetch_assoc();
        $arr=["result"=>"success", "username"=>$row['username']];     
    } else {
        $arr= ["result"=>"error","message"=>"Invalid username or password"];
    }
} else {
   $arr= ["result"=>"error","message"=>"Database error"];
}
echo json_encode($arr);
$stmt->close();
$conn->close();

?>