# Lec 30 - Build complete RESTful APIs with proper routes

## Description

This assignment is about building a working REST API using Express.js. We create a simple blog API with GET, POST, PUT, and DELETE endpoints. Data is stored in an array (in-memory) for simplicity.

## What I Used

- Express.js framework
- `express.json()` middleware to parse JSON body
- `app.get()`, `app.post()`, `app.put()`, `app.delete()` for routes
- Status codes: 200 (OK), 201 (Created), 404 (Not Found), 400 (Bad Request)

## How to Run

1. Run `npm init -y` in this folder
2. Run `npm install express`
3. Run `node app.js`
4. Test with Postman or browser at `http://localhost:3000`

## How I Thought About It

1. Installed Express using npm.
2. Created an Express app and set up JSON middleware.
3. Created an array to store posts (like a simple database).
4. Built each route one by one following REST conventions.
5. Used `req.params.id` to get the ID from the URL.
6. Used `req.body` to get data sent by the client.
7. Sent appropriate status codes with each response.
