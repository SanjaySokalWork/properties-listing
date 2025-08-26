const jwt = require("jsonwebtoken");
const User = require("../entities/User");

const SECRET_KEY = "Test_Secret_Key";

const generateToken = (user) => {
    return jwt.sign({
        id: user._id,
        name: user.name,
        email: user.email,
    }, SECRET_KEY, { expiresIn: "1h" })
}

const verifyToken = (token) => {
    if (!token) {
        return { message: "Unauthorized" };
    }
    try {
        return jwt.verify(token.split(" ")[1], SECRET_KEY);
    } catch (error) {
        return { message: "Unauthorized" };
    }
}

const authenticateToken = (req, res, next) => {
    const token = req.headers.authorization.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
}

const isAdmin = (req, res, next) => {
    const token = req.headers.authorization.split(" ")[1];
    const decoded = verifyToken(token);
    if (decoded.role !== "admin") {
        return res.status(401).json({ message: "Unauthorized" });
    }
    next();
}

const logout = async (token) => {
    const decoded = verifyToken(token);
    const user = User.findById(decoded.id);
    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }
    return { message: "Logged out successfully" };
}

module.exports = { generateToken, verifyToken, authenticateToken, logout, isAdmin };
