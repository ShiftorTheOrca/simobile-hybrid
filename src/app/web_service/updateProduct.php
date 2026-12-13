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

if (
  isset(
  $_POST['name'],
  $_POST['id_category'],
  $_POST['description'],
  $_POST['purchase_price'],
  $_POST['sale_price'],
  $_POST['stock'],
  $_POST['url'], 
  $_POST['id_product'], 
)
) {
  extract($_POST);
  $stmt = $conn->prepare(
    "UPDATE sim_products SET 
      name=?, id_category=?, description=?, purchase_price=?, sale_price=?, stock=?, url=?
      WHERE id_product=?"
  );

  $stmt->bind_param("sisddisi", $name, $id_category, $description, $purchase_price, $sale_price, $stock, $url, $id_product);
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