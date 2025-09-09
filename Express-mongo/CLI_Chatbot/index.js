const express = require("express");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const users = require("./data/users");
const { secretKey } = require("./middleware/auth");
const taskRoutes = require("./routes/tasks");

const app = express();
app.use(bodyParser.json());

// ---- LOGIN ----
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);
  if (!user) return res.status(404).json({ message: "User not found" });

  const validPassword = bcrypt.compareSync(password, user.password);
  if (!validPassword) return res.status(401).json({ message: "Invalid password" });

  const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, secretKey, {
    expiresIn: "1h"
  });

  res.json({ message: "Login successful", token });
});

// Mount task routes
app.use("/", taskRoutes);

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
