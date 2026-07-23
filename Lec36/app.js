// Lec 36 - Image Upload with Multer + Session Cart

const express = require("express");
const multer = require("multer");
const session = require("express-session");
const path = require("path");

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve uploaded files as static
app.use("/uploads", express.static("uploads"));

// session setup
app.use(session({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: true
}));


// ===== MULTER SETUP for Image Upload =====

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, "uploads/");  // save files to uploads folder
    },
    filename: function(req, file, cb) {
        // keep original name with timestamp to avoid duplicates
        let uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName);
    }
});

const upload = multer({ storage: storage });


// ===== IMAGE UPLOAD ROUTES =====

// upload page (simple HTML form)
app.get("/upload", function(req, res) {
    res.send(`
        <h1>Upload Image</h1>
        <form action="/upload" method="POST" enctype="multipart/form-data">
            <input type="file" name="image" required>
            <button type="submit">Upload</button>
        </form>
    `);
});

// handle upload
app.post("/upload", upload.single("image"), function(req, res) {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded!" });
    }

    res.json({
        message: "File uploaded successfully!",
        filename: req.file.filename,
        path: "/uploads/" + req.file.filename
    });
});


// ===== SESSION CART ROUTES =====

// view cart
app.get("/cart", function(req, res) {
    let cart = req.session.cart || [];
    res.json({ cart: cart, totalItems: cart.length });
});

// add item to cart
app.post("/cart/add", function(req, res) {
    // create cart if it doesn't exist
    if (!req.session.cart) {
        req.session.cart = [];
    }

    let item = {
        name: req.body.name,
        price: req.body.price,
        quantity: req.body.quantity || 1
    };

    req.session.cart.push(item);

    res.json({
        message: item.name + " added to cart!",
        cart: req.session.cart
    });
});

// remove item from cart by index
app.delete("/cart/remove/:index", function(req, res) {
    let cart = req.session.cart || [];
    let index = parseInt(req.params.index);

    if (index < 0 || index >= cart.length) {
        return res.status(400).json({ message: "Invalid index" });
    }

    let removed = cart.splice(index, 1);
    res.json({
        message: removed[0].name + " removed from cart!",
        cart: cart
    });
});

// clear cart
app.delete("/cart/clear", function(req, res) {
    req.session.cart = [];
    res.json({ message: "Cart cleared!" });
});


// home route
app.get("/", function(req, res) {
    res.json({
        message: "Image Upload & Cart API",
        endpoints: [
            "GET /upload - Upload form",
            "POST /upload - Upload image",
            "GET /cart - View cart",
            "POST /cart/add - Add item",
            "DELETE /cart/remove/:index - Remove item",
            "DELETE /cart/clear - Clear cart"
        ]
    });
});


// make sure uploads folder exists
const fs = require("fs");
if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}


app.listen(PORT, function() {
    console.log(`Server running at http://localhost:${PORT}`);
});
