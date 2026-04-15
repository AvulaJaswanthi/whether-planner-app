<?php
include "db.php";

$username = $_POST['username'];
$password = password_hash($_POST['password'], PASSWORD_DEFAULT);

$sql = "INSERT INTO users (username, password) VALUES ('$username', '$password')";

if ($conn->query($sql)) {
    echo "<script>
            alert('Registered Successfully!');
            window.location.href='index.php';
          </script>";
} else {
    echo "Error";
}
?>