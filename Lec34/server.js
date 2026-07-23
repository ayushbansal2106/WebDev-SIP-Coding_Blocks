// Lec 34 - Express + Mongoose API

const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());

// connect to MongoDB
mongoose.connect("mongodb://localhost:27017/shopDB")
    .then(function() { console.log("Connected to MongoDB!"); })
    .catch(function(err) { console.log("DB Error:", err); });


// ===== Product Model =====
const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, default: "general" },
    inStock: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model("Product", productSchema);


// ===== API Routes =====

// GET all products
app.get("/api/products", async function(req, res) {
    try {
        let products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single product
app.get("/api/products/:id", async function(req, res) {
    try {
        let product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST create product
app.post("/api/products", async function(req, res) {
    try {
        let product = new Product({
            name: req.body.name,
            price: req.body.price,
            category: req.body.category
        });

        let saved = await product.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT update product
app.put("/api/products/:id", async function(req, res) {
    try {
        let product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }  // return updated document
        );
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE product
app.delete("/api/products/:id", async function(req, res) {
    try {
        let product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json({ message: "Product deleted", product: product });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Home route
app.get("/", function(req, res) {
    res.json({ message: "Shop API - use /api/products" });
});

// start server
app.listen(PORT, function() {
    console.log(`Server running at http://localhost:${PORT}`);
});
