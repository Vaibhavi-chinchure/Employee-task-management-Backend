

// require("dotenv").config();

// const app = require("./app");
// const db = require("./config/database");
// async function startServer() {
//   try {
//     const connection = await db.getConnection();
//     console.log("Database Connected");
//     connection.release();

//     app.listen(process.env.PORT, () => {
//       console.log(`Server running on port ${process.env.PORT}`);
//     });
//   } catch (error) {
//     console.error("Database Connection Failed:", error);
//   }
// }

// startServer();

require("dotenv").config();

const app = require("./app");
const db = require("./config/database");

async function startServer() {
  try {
    const connection = await db.getConnection();
    console.log("✅ Database Connected");
    connection.release();

    const PORT = process.env.PORT || 5000;

    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`🚀 Also available on http://0.0.0.0:${PORT}`);
    });

    server.on('error', (err) => {
      console.error('❌ Server error:', err);
    });

  } catch (error) {
    console.error("❌ Database Connection Failed:", error);
  }
}

startServer();