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
$sql = "SELECT COUNT(*) 
    FROM sim_transactions WHERE DATE(tanggal)=?";

$stmt = $conn->prepare($sql);
$stmt->bind_param('s', $timestamp);

$stmt->execute();

$result = $stmt->get_result();
$data = 0;
if ($row = $result->fetch_assoc()) {
    $data = $row;
}
echo json_encode($data);

$stmt->close();
$conn->close();

?>