# Lec 31 - Practice MongoDB CRUD operations

## Description

This assignment is about practicing MongoDB CRUD (Create, Read, Update, Delete) operations. We write MongoDB shell queries to work with collections and documents. MongoDB stores data as JSON-like documents.

## What I Used

- `db.collection.insertOne()` and `insertMany()` for creating
- `db.collection.find()` for reading
- `db.collection.updateOne()` and `updateMany()` for updating
- `db.collection.deleteOne()` and `deleteMany()` for deleting
- Query filters like `{ age: { $gt: 18 } }`

## How I Thought About It

1. MongoDB stores data as documents (like JSON objects) inside collections.
2. Each document has fields (key-value pairs).
3. Used `insertOne` and `insertMany` to add documents.
4. Used `find` with filters to search for specific documents.
5. Used `updateOne` to change a specific document's field.
6. Used `deleteOne` to remove a document.
7. These are the same CRUD operations but for a NoSQL database.
