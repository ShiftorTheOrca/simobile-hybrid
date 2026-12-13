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

$id = $_GET['id'];
$sql = "SELECT * FROM sim_products WHERE id_product=?";

$stmt = $conn->prepare($sql);
$stmt->bind_param('i', $id);

$stmt->execute();

$result = $stmt->get_result();
$data = array();

if ($row = $result->fetch_assoc()) {
    $data['product'] = $row;
}
echo json_encode($data);

$stmt->close();
$conn->close();

?>