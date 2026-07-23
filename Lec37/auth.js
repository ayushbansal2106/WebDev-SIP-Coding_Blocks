// Lec 37 - Register, Login, and Logout APIs

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const session = require("express-session");

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());

// session setup
app.use(session({
    secret: "super-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 } // 1 hour session
}));

// database connection
mongoose.connect("mongodb://localhost:27017/authDB")
    .then(function() { console.log("Connected to MongoDB!"); })
    .catch(function(err) { console.log("DB Error:", err); });


// ===== User Schema & Model =====
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", userSchema);


// ===== Auth Routes =====

// 1. REGISTER
app.post("/api/register", async function(req, res) {
    try {
        let { name, email, password } = req.body;

        // validate inputs
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email, and password are required!" });
        }

        // check if email already exists
        let existingUser = await User.findOne({ email: email });
        if (existingUser) {
            return res.status(400).json({ message: "Email is already registered!" });
        }

        // hash password (salt rounds = 10)
        let hashedPassword = await bcrypt.hash(password, 10);

        // create and save new user
        let newUser = new User({
            name: name,
            email: email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "User registered successfully!",
            user: { id: newUser._id, name: newUser.name, email: newUser.email }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 2. LOGIN
app.post("/api/login", async function(req, res) {
    try {
        let { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required!" });
        }

        // find user by email
        let user = await User.findOne({ email: email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password!" });
        }

        // compare entered password with hashed password in database
        let isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password!" });
        }

        // store user info in session
        req.session.userId = user._id;
        req.session.userName = user.name;

        res.json({
            message: "Logged in successfully!",
            user: { id: user._id, name: user.name, email: user.email }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 3. LOGOUT
app.post("/api/logout", function(req, res) {
    req.session.destroy(function(err) {
        if (err) {
            return res.status(500).json({ message: "Could not log out" });
        }
        res.clearCookie("connect.sid");
        res.json({ message: "Logged out successfully!" });
    });
});


// 4. PROFILE (Protected Route - requires login)
app.get("/api/profile", async function(req, res) {
    if (!req.session.userId) {
        return res.status(401).json({ message: "Unauthorized! Please log in first." });
    }

    try {
        let user = await User.findById(req.session.userId).select("-password");
        res.json({ user: user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// Start server
app.listen(PORT, function() {
    console.log(`Auth Server running at http://localhost:${PORT}`);
});
