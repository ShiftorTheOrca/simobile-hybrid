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
   $_POST['url']
)
) {
   extract($_POST);
   $url = ($_POST['url'] != '') ? $_POST['url'] : 'https://katalog.nurasouvenir.com/assets/images/product-placeholder.png"';
   $stmt = $conn->prepare(
      "INSERT INTO sim_products 
         (name, id_category, description, purchase_price, sale_price, stock, url) 
         VALUES (?, ?, ?, ?, ?, ?, ?)"
   );

   $stmt->bind_param("sisddis", $name, $id_category, $description, $purchase_price, $sale_price, $stock, $url);
   if ($stmt->execute()) {
      $arr = ["result" => "success"];
   } else {
      $arr = ["result" => "error", "message" => "Gagal simpan data: terjadi kesalahan"];
   }
} else {
   $arr = ["result" => "error", "message" => "Gagal simpan data: data tidak lengkap"];
}
echo json_encode($arr);

$stmt->close();
$conn->close();

?>