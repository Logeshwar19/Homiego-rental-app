const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../promodels/User");

const router = express.Router();

// Signup Route
router.post("/signup", async (req, res) => {
  try {
    const { name, email, mobile, password, picture } = req.body;

    if (!name || !email || !mobile || !password)
      return res.status(400).json({ error: "All fields required" });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ error: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      mobile,
      password: hashedPassword,
      picture,
    });

    res.status(201).json({
      message: "Account created",
      user: {
        id: newUser._id,       // ⭐ IMPORTANT
        name: newUser.name,
        email: newUser.email,
        mobile: newUser.mobile,
        picture: newUser.picture,
      },
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Login Route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ error: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ error: "Invalid email or password" });

    res.json({
      message: "Login successful",
      user: {
        id: user._id,        // ⭐ SAME HERE
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        picture: user.picture,
      },
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
