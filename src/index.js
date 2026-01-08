const express = require("express");
const dotenv = require("dotenv").config();
const dbConnect = require("./config/dbConnect");
const authController = require("./controllers/authController");
const homeController = require("./controllers/homeController");
const generateToken = require("./utils/token");

const app = express();

// Middleware
app.use(express.json());

//For database connection
dbConnect();

//Routes

app.use("/api/auth", require("./routes/authRoute"));
app.use("/api", require("./routes/homeRoute"));

// Start the server
const PORT = process.env.PORT || 4501;

app.listen(PORT, () => {
  console.log(`Server is running port at ${PORT}`);
});
