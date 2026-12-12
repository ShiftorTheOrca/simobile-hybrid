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
$sql = "SELECT * FROM sim_transaksi WHERE id_transaksi=?";

$stmt = $conn->prepare($sql);
$stmt->bind_param('i', $keyword);

$stmt->execute();
$result = $stmt->get_result();

$data = array();
if ($row = $result->fetch_assoc()) {
    $data['transaksi'] = $row;

    $sql = "SELECT dt.id_product, dt.jumlah, dt.harga_jual 
        FROM sim_detail_transaksi dt WHERE dt.id_transaksi=?";

    $stmt = $conn->prepare($sql);
    $stmt->bind_param('i', $keyword);

    $stmt->execute();
    $result = $stmt->get_result();

    $detail_transaksi = array();
    while ($row = $result->fetch_assoc()) {
        $detail_transaksi[] = $row;
    }
    $data['detail'] = $detail_transaksi;
}
echo json_encode($data);

$stmt->close();
$conn->close();

?>