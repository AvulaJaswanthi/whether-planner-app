<?php
session_start();

if (!isset($_SESSION['user'])) {
    header("Location: index.php");
}
?>

<!DOCTYPE html>
<html>
<head>
<title>Weather Travel Planner</title>

<style>
body {
    margin: 0;
    font-family: Arial;
    background: linear-gradient(to right, #36d1dc, #5b86e5);
    text-align: center;
    color: white;
}

.container {
    background: white;
    color: black;
    padding: 20px;
    width: 400px;
    margin: auto;
    margin-top: 50px;
    border-radius: 15px;
    box-shadow: 0px 10px 25px rgba(0,0,0,0.2);
}

input {
    padding: 10px;
    width: 70%;
    border-radius: 8px;
    border: 1px solid #ccc;
}

button {
    padding: 10px;
    margin: 5px;
    border: none;
    border-radius: 8px;
    background: #5b86e5;
    color: white;
    cursor: pointer;
}

.card {
    background: #fff;
    margin: 10px 0;
    padding: 10px;
    border-radius: 10px;
    text-align: left;
}

.best-day {
    background: #d4edda;
    padding: 10px;
    margin-top: 10px;
    border-radius: 10px;
}
</style>

</head>
<body>

<div class="container">

<h2>🌦️ Weather Travel Planner</h2>

<p>Welcome <?php echo $_SESSION['user']; ?> 👋</p>

<input type="text" id="city" placeholder="Enter city">
<br>

<button onclick="getWeather()">Check Weather</button>
<button onclick="saveTrip()">Save Trip</button>
<button onclick="clearData()">Clear</button>
<button onclick="clearTrips()">Clear Trips 🗑️</button>

<div id="result"></div>

<br>
<a href="logout.php">Logout</a>

</div>

<script src="script.js"></script>

</body>
</html>