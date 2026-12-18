import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../model/userModel.js";

const router = express.Router();

// makes a token that proves who the user is (valid for 7 days)
const makeToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// POST /auth/signup  -> create a new account
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    // is this email already used?
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({ message: "This email is already registered" });
    }

    // never save the real password, save a hashed version
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({
      token: makeToken(user._id),
      user: { name: user.name, email: user.email },
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Could not create account" });
  }
});

// POST /auth/login  -> check email + password
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please enter email and password" });
    }

    // password is hidden by default in the model, so we ask for it with +password
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");

    // compare the typed password with the hashed one
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Wrong email or password" });
    }

    res.status(200).json({
      token: makeToken(user._id),
      user: { name: user.name, email: user.email },
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Could not log in" });
  }
});

export default router;
