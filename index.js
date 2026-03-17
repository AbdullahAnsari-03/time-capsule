require("./config/initDb");
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const app = express();

app.use(cors({
  origin: "*"
}));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Time Capsule API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

const messageRoutes = require("./routes/messageRoutes");
app.use("/messages", messageRoutes);

require("./workers/deliveryWorker");