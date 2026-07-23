// Lec 30 - Complete RESTful API with Express.js

const express = require("express");
const app = express();
const PORT = 3000;

// middleware to parse JSON body
app.use(express.json());

// in-memory data (like a simple database)
let posts = [
    { id: 1, title: "First Post", content: "This is my first blog post.", author: "Ayush" },
    { id: 2, title: "Learning Express", content: "Express makes building APIs easy.", author: "Priya" },
    { id: 3, title: "JavaScript Tips", content: "Use const and let instead of var.", author: "Rahul" }
];

let nextId = 4;  // to assign IDs to new posts


// ===== GET all posts =====
app.get("/posts", function(req, res) {
    res.json(posts);
});


// ===== GET single post by ID =====
app.get("/posts/:id", function(req, res) {
    let id = parseInt(req.params.id);
    let post = posts.find(function(p) { return p.id === id; });

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
});


// ===== POST - Create new post =====
app.post("/posts", function(req, res) {
    let { title, content, author } = req.body;

    // basic validation
    if (!title || !content || !author) {
        return res.status(400).json({ message: "Title, content and author are required" });
    }

    let newPost = {
        id: nextId++,
        title: title,
        content: content,
        author: author
    };

    posts.push(newPost);
    res.status(201).json(newPost);
});


// ===== PUT - Update a post =====
app.put("/posts/:id", function(req, res) {
    let id = parseInt(req.params.id);
    let post = posts.find(function(p) { return p.id === id; });

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    // update fields if they are provided
    if (req.body.title) post.title = req.body.title;
    if (req.body.content) post.content = req.body.content;
    if (req.body.author) post.author = req.body.author;

    res.json(post);
});


// ===== DELETE - Remove a post =====
app.delete("/posts/:id", function(req, res) {
    let id = parseInt(req.params.id);
    let index = posts.findIndex(function(p) { return p.id === id; });

    if (index === -1) {
        return res.status(404).json({ message: "Post not found" });
    }

    let deleted = posts.splice(index, 1);
    res.json({ message: "Post deleted", post: deleted[0] });
});


// ===== Home route =====
app.get("/", function(req, res) {
    res.json({
        message: "Welcome to Blog API!",
        endpoints: [
            "GET /posts - Get all posts",
            "GET /posts/:id - Get one post",
            "POST /posts - Create post",
            "PUT /posts/:id - Update post",
            "DELETE /posts/:id - Delete post"
        ]
    });
});


// start server
app.listen(PORT, function() {
    console.log(`Server running at http://localhost:${PORT}`);
});
