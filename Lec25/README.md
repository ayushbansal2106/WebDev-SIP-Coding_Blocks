# Lec 25 - Perform read, write, update, and delete operations on files

## Description

This assignment is about using Node.js `fs` (file system) module to work with files. We learn to create files, read their content, update (append) data, and delete files. These are basic CRUD operations on the file system.

## What I Used

- `fs.writeFileSync()` to create/write files
- `fs.readFileSync()` to read file content
- `fs.appendFileSync()` to add data to existing file
- `fs.unlinkSync()` to delete a file
- `fs.existsSync()` to check if file exists
- Both sync and async versions

## How I Thought About It

1. First imported the `fs` module using `require("fs")`.
2. Used `writeFileSync` to create a new text file.
3. Used `readFileSync` to read and display its content.
4. Used `appendFileSync` to add more text to the file.
5. Used `unlinkSync` to delete the file.
6. Also showed async versions with callbacks for comparison.
7. To run: `node index.js`
