# Lec 36 - Implement image upload and session-based cart feature

## Description

This assignment is about two things: uploading images using Multer library and managing a shopping cart using Express sessions. Multer handles file uploads and express-session stores cart data per user.

## What I Used

- `multer` for file uploads (handles multipart/form-data)
- `express-session` for session management
- `multer.diskStorage()` to configure where files get saved
- Session object `req.session` to store cart items per user

## How to Run

1. Run `npm init -y`
2. Run `npm install express multer express-session`
3. Run `node app.js`

## How I Thought About It

1. For image upload: Multer middleware intercepts the file from the form and saves it to a folder.
2. Configured Multer to save files in an `uploads/` folder with original filename.
3. For cart: Express-session creates a unique session for each user.
4. Cart items are stored in `req.session.cart` array.
5. Users can add items, view cart, and remove items - all stored in session memory.
