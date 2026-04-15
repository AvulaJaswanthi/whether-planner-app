<?php
session_start();
include "db.php";

// Only run when form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';

    if ($username == "" || $password == "") {
        echo "Please fill all fields";
        exit();
    }

    $sql = "SELECT * FROM users WHERE username='$username'";
    $result = $conn->query($sql);

    if ($result && $result->num_rows > 0) {
        $user = $result->fetch_assoc();

        if (password_verify($password, $user['password'])) {
            $_SESSION['user'] = $username;
            header("Location: dashboard.php");
            exit();
        } else {
            echo "Wrong password";
        }
    } else {
        echo "User not found";
    }

} else {
    echo "Access denied";
}
?>