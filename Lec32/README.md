# Lec 32 - Create Mongoose models and perform database operations

## Description

This assignment is about using Mongoose library to work with MongoDB in Node.js. Mongoose provides a schema-based solution to model our data. We define schemas, create models, and perform database operations using Mongoose methods.

## What I Used

- `mongoose.connect()` to connect to MongoDB
- `mongoose.Schema()` to define data structure
- `mongoose.model()` to create a model
- Model methods: `.save()`, `.find()`, `.findById()`, `.updateOne()`, `.deleteOne()`
- Schema validation: `required`, `minlength`, `default`

## How to Run

1. Make sure MongoDB is running
2. Run `npm init -y` and `npm install mongoose`
3. Run `node app.js`

## How I Thought About It

1. Connected to MongoDB using `mongoose.connect()`.
2. Defined a Schema that describes what fields a document should have.
3. Created a Model from the schema - this is like a class for our data.
4. Used the model to create, read, update and delete documents.
5. Mongoose validates data before saving (like required fields).
