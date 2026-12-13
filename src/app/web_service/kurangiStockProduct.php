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

if (isset($_POST['id_product'], $_POST['jumlah'])) {
  extract($_POST);
  $stmt = $conn->prepare(
    "UPDATE sim_products SET 
      stock = stock - ?, 
      WHERE id_product=?"
  );

  $stmt->bind_param("ii", $jumlah, $id_product);
  if ($stmt->execute()) {
    $arr = ["result" => "success"];
  } else {
    $arr = ["result" => "error", "message" => "Gagal update data: terjadi kesalahan"];
  }
} else {
   $arr = ["result" => "error", "message" => "Gagal update data: data tidak lengkap"];
}

echo json_encode($arr);
$stmt->close();
$conn->close();

?>