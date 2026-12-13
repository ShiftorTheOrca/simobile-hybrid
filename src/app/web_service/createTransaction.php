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

if (isset($_POST['timestamp'], $_POST['total'], $_POST['items'])) {
   $stmt = $conn->prepare(
      "INSERT INTO sim_transaksi (tanggal, total) VALUES (?, ?)"
   );

   $stmt->bind_param("sd", $timestamp, $total);
   if ($stmt->execute()) {
      // Insert detail transaksi
      $last_id = $stmt->insert_id;
      $item_array = json_decode($items, true);

      foreach ($item_array as $item) {
         $id_product = $item['id_product'];
         $jumlah = $item['jumlah'];
         $harga = $item['harga'];

         $stmt = $conn->prepare(
            "INSERT INTO sim_detail_transaksi (id_transaksi, id_product, jumlah, harga_jual) VALUES (?, ?, ?)"
         );

         $stmt->bind_param("iiid", $last_id, $id_product, $jumlah, $harga);
         $stmt->execute();
      }

      $arr = [
         "result" => "success",
         "last_id" => $last_id
      ];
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