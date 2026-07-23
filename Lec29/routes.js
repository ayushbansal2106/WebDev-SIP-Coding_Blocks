// Lec 29 - Blog Schema and Routes Design

// This file shows the route structure for a blog API
// It's a planning file - the actual implementation is in Lec 30

// ===== SCHEMA DESIGN =====

const blogPostSchema = {
    id: "Number - auto generated",
    title: "String - required - the blog title",
    content: "String - required - the blog body text",
    author: "String - required - who wrote it",
    category: "String - optional - like 'tech', 'travel'",
    createdAt: "Date - auto generated - when it was created"
};

console.log("Blog Post Schema:", blogPostSchema);


// ===== ROUTE DESIGN =====

const routes = [
    { method: "GET",    path: "/posts",     description: "Get all blog posts" },
    { method: "GET",    path: "/posts/:id", description: "Get one blog post by ID" },
    { method: "POST",   path: "/posts",     description: "Create a new blog post" },
    { method: "PUT",    path: "/posts/:id", description: "Update a blog post" },
    { method: "DELETE", path: "/posts/:id", description: "Delete a blog post" }
];

console.log("\nAPI Routes:");
routes.forEach(function(route) {
    console.log(`${route.method.padEnd(8)} ${route.path.padEnd(15)} -> ${route.description}`);
});


// ===== SAMPLE DATA =====

const samplePosts = [
    {
        id: 1,
        title: "Getting Started with Node.js",
        content: "Node.js is a JavaScript runtime built on Chrome's V8 engine...",
        author: "Ayush",
        category: "tech",
        createdAt: "2026-01-15"
    },
    {
        id: 2,
        title: "My Trip to Manali",
        content: "Manali is a beautiful hill station in Himachal Pradesh...",
        author: "Priya",
        category: "travel",
        createdAt: "2026-02-20"
    }
];

console.log("\nSample Posts:", JSON.stringify(samplePosts, null, 2));
