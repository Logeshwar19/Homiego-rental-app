const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" })); // allow base64 images from frontend

// ✅ Serve static frontend files from public folder
app.use(express.static("public"));

// Routes
const propertiesRouter = require("./proroutes/properties");
const usersRouter = require("./proroutes/users"); // ✅ new route added

app.use("/api/properties", propertiesRouter);
app.use("/api/users", usersRouter); // ✅ user routes connected

// ✅ Send home.html when root URL is visited
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/login.html");
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("MongoDB error:", err.message));
