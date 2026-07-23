// Lec 25 - File System CRUD Operations

const fs = require("fs");

// ===== 1: CREATE - Write a new file =====
console.log("===== 1: Create File =====");

fs.writeFileSync("notes.txt", "Hello! This is my first file created using Node.js.\n");
console.log("File 'notes.txt' created successfully!");


// ===== 2: READ - Read file content =====
console.log("\n===== 2: Read File =====");

let content = fs.readFileSync("notes.txt", "utf-8");
console.log("File content:", content);


// ===== 3: UPDATE - Append data to file =====
console.log("===== 3: Update (Append) File =====");

fs.appendFileSync("notes.txt", "This line was added later.\n");
fs.appendFileSync("notes.txt", "Learning Node.js file system module.\n");
console.log("Data appended to file!");

// read again to see updated content
let updatedContent = fs.readFileSync("notes.txt", "utf-8");
console.log("Updated content:\n", updatedContent);


// ===== 4: OVERWRITE - Replace file content =====
console.log("===== 4: Overwrite File =====");

fs.writeFileSync("notes.txt", "This is completely new content. Old data is gone.\n");
let newContent = fs.readFileSync("notes.txt", "utf-8");
console.log("New content:", newContent);


// ===== 5: CHECK if file exists =====
console.log("===== 5: Check File Exists =====");

if (fs.existsSync("notes.txt")) {
    console.log("notes.txt exists!");
} else {
    console.log("notes.txt does not exist!");
}

if (fs.existsSync("random.txt")) {
    console.log("random.txt exists!");
} else {
    console.log("random.txt does not exist!");
}


// ===== 6: DELETE - Remove a file =====
console.log("\n===== 6: Delete File =====");

// first create a test file to delete
fs.writeFileSync("temp.txt", "This file will be deleted.");
console.log("Created temp.txt");

// now delete it
fs.unlinkSync("temp.txt");
console.log("temp.txt has been deleted!");


// ===== 7: ASYNC Version (with callbacks) =====
console.log("\n===== 7: Async File Operations =====");

// async write
fs.writeFile("async-notes.txt", "This file was created asynchronously!\n", function(err) {
    if (err) {
        console.log("Error writing file:", err);
        return;
    }
    console.log("async-notes.txt created!");

    // async read (inside callback so it runs after write is done)
    fs.readFile("async-notes.txt", "utf-8", function(err, data) {
        if (err) {
            console.log("Error reading file:", err);
            return;
        }
        console.log("Async file content:", data);

        // clean up - delete the async file
        fs.unlink("async-notes.txt", function(err) {
            if (err) console.log("Error deleting:", err);
            else console.log("async-notes.txt deleted!");
        });
    });
});


// ===== 8: Working with JSON files =====
console.log("\n===== 8: JSON File =====");

let students = [
    { name: "Ayush", age: 20, course: "B.Tech" },
    { name: "Priya", age: 22, course: "MCA" },
    { name: "Rahul", age: 21, course: "BCA" }
];

// save array as JSON file
fs.writeFileSync("students.json", JSON.stringify(students, null, 2));
console.log("students.json created!");

// read JSON file and parse it back to array
let data = fs.readFileSync("students.json", "utf-8");
let parsed = JSON.parse(data);
console.log("Students from file:", parsed);

// clean up
fs.unlinkSync("students.json");
console.log("students.json deleted!");
