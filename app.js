// const express = require("express");
// const cors = require("cors");

// const authRoutes = require("./routes/authRoutes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", authRoutes);

// app.get("/", (req, res) => {
//   res.send("Employee Task Management API");
// });
// app.post("/api/auth/register", (req, res) => {
//   res.json({ message: "Direct register route working" });
// });
// module.exports = app;

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const taskRoutes = require("./routes/taskRoutes");
const app = express();

console.log("✅ App starting...");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Employee Task Management API");
});
app.use("/api/users", userRoutes);
console.log("🔄 Mounting auth routes...");
app.use("/api/auth", authRoutes);
console.log("✅ Auth routes mounted");
app.use("/api/employees", employeeRoutes);
app.use("/api/tasks", taskRoutes);
app.use((req, res) => {
  console.log(`❌ 404: ${req.method} ${req.path}`);
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`
  });
});

module.exports = app;