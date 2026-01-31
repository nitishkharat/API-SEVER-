const express = require("express");
const app = express();

// allow JSON data
app.use(express.json());

// test API
app.get("/", (req, res) => {
  res.send("API is working");
});

// 1️⃣ GET API - fetch users
app.get("/users", (req, res) => {
  const users = [
    { id: 1, name: "Nitish" },
    { id: 2, name: "Rahul" },
  ];
  res.json(users);
});

// 2️⃣ POST API - add a user
app.post("/users", (req, res) => {
  const newUser = req.body; // user sent from client
  // Here we just return it back (no DB yet)
  res.json({
    message: "User received successfully",
    user: newUser,
  });
});

// start server
app.listen(3000, () => {
  console.log("Server started on port 3000");
});
