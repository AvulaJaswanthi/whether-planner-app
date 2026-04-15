<!DOCTYPE html>
<html>
<head>
  <title>Login</title>
  <style>
    body {
      margin: 0;
      font-family: Arial;
      height: 100vh;
      background: linear-gradient(to right, #36d1dc, #5b86e5);
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .card {
      background: #ddd;
      padding: 30px;
      border-radius: 12px;
      width: 320px;
      text-align: center;
      box-shadow: 0px 10px 25px rgba(0,0,0,0.2);
    }

    h2 {
      margin-bottom: 20px;
    }

    input {
      width: 90%;
      padding: 10px;
      margin: 10px 0;
      border-radius: 6px;
      border: 1px solid #333;
    }

    button {
      width: 95%;
      padding: 10px;
      background: #5b86e5;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 16px;
    }

    button:hover {
      background: #3f6ad8;
    }

    a {
      color: blue;
      text-decoration: none;
    }

    p {
      margin-top: 15px;
    }
  </style>
</head>
<body>

<div class="card">
  <h2> Weather Travel Planner page Login</h2>

  <form action="login.php" method="POST">
    <input type="text" name="username" placeholder="Enter Username" required>
    <input type="password" name="password" placeholder="Enter Password" required>
    <button type="submit">Login</button>
  </form>

  <p>New User? <a href="register.html">Register Here</a></p>
</div>

</body>
</html>