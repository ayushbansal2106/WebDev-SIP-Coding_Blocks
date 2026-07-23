# Lec 34 - Create models and APIs

## Description

This assignment combines Express.js with a database. We create Mongoose models and build API endpoints that actually save/read data from MongoDB instead of in-memory arrays.

## What I Used

- Express.js for the server and routes
- Mongoose for database models
- MVC-like structure: separate model and routes
- Error handling with try/catch

## How to Run

1. Make sure MongoDB is running
2. Run `npm init -y`
3. Run `npm install express mongoose`
4. Run `node server.js`

## How I Thought About It

1. Created a Mongoose model for a Product.
2. Set up Express server with JSON middleware.
3. Built API routes that use the Mongoose model to talk to the database.
4. Each route has error handling with try/catch.
5. This is how real backend applications are structured.
