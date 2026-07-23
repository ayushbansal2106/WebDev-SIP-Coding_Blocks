# Lec 37 - Create register, login, and logout APIs

## Description

This assignment is about building user authentication - register, login, and logout. We use bcrypt to hash passwords (never store plain text passwords!) and express-session to track who is logged in.

## What I Used

- `bcrypt` for password hashing
- `express-session` for login sessions
- Mongoose User model with email and password fields
- Validation before registration

## How to Run

1. Make sure MongoDB is running
2. Run `npm init -y`
3. Run `npm install express mongoose bcrypt express-session`
4. Run `node auth.js`

## How I Thought About It

1. Created a User model with name, email, and password fields.
2. For registration: hash the password using bcrypt before saving to database.
3. For login: find user by email, then compare the entered password with the hashed one.
4. If login is successful, save user info in the session.
5. For logout: destroy the session.
6. Never store plain text passwords - always hash them.
