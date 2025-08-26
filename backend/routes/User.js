const express = require("express")
const User = require("../entities/User");
const bcrypt = require("bcrypt");
const { generateToken, authenticateToken, verifyToken, logout } = require("../auth/auth");

const router = express.Router();

// register user
router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, role: "user" });
    res.status(201).json(user);
})

// register admin
router.post("/register-admin", async (req, res) => {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = await User.create({ name, email, password: hashedPassword, role: "admin" });
    res.status(201).json(admin);
});

// login user
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
        return res.status(400).json({ message: "Invalid password" });
    }
    const token = generateToken(user);
    res.status(200).json({ token });
})

// logout user
router.post("/logout", authenticateToken, async (req, res) => {
    const token = req.headers.authorization.split(" ")[1];
    const result = await logout(token);
    res.status(200).json(result);
})

// verify user
router.post("/verify", authenticateToken, async (req, res) => {
    const token = req.headers.authorization.split(" ")[1];
    const result = await verifyToken(token);
    res.status(200).json({ message: "User verified", user: result });
})

module.exports = router;
