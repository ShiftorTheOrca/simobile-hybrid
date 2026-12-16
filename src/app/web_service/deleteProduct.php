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

if (isset($_POST['id_product'])) {
  extract($_POST);

  // Ambil URL foto produk dulu sebelum data dihapus dari database
  $url = '';
  $stmtSelect = $conn->prepare("SELECT url FROM sim_products WHERE id_product=?");
  $stmtSelect->bind_param("i", $id_product);
  $stmtSelect->execute();
  $result = $stmtSelect->get_result();
  if ($row = $result->fetch_assoc()) {
    $url = $row['url'];
  }
  $stmtSelect->close();

  // Hapus data produk dari database
  $stmt = $conn->prepare("DELETE FROM sim_products WHERE id_product=?");
  $stmt->bind_param("i", $id_product);

  try {
    if ($stmt->execute()) {
      // Jika foto berasal dari folder images/ di server, hapus juga file fotonya
      if ($url != '' && strpos($url, '/simobile/images/') !== false) {
        $urlTanpaQuery = explode('?', $url)[0];
        $filename = basename(urldecode($urlTanpaQuery));
        $filePath = 'images/' . $filename;

        if (file_exists($filePath)) {
          unlink($filePath);
        }
      }

      $arr = ["result" => "success"];
    } else {
      $arr = ["result" => "error", "message" => "Gagal menghapus data"];
    }
  } catch (Exception $e) {
    $arr = ["result" => "error", "message" => "Gagal menghapus data: produk masih digunakan dalam riwayat transaksi"];
  }
  $stmt->close();
} else {
  $arr = ["result" => "error", "message" => "Gagal menghapus data: id_product tidak ditemukan"];
}

echo json_encode($arr);
$conn->close();
?>
