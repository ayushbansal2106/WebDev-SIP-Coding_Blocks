# Lec 17 - Create async examples using promises and async/await

## Description

This assignment is about asynchronous JavaScript. In real apps, we often wait for data from servers. Promises and async/await help us handle these delays without freezing the page. We practice creating promises, chaining them, and using async/await syntax.

## What I Used

- `setTimeout` to simulate delays
- `new Promise((resolve, reject) => {})` to create promises
- `.then()` and `.catch()` for promise chaining
- `async` and `await` keywords
- `try/catch` for error handling in async functions

## How I Thought About It

1. Started with understanding callbacks and why they can get messy (callback hell).
2. Created a simple Promise that resolves after a delay using setTimeout.
3. Used `.then()` to do something when the promise finishes.
4. Used `.catch()` to handle errors.
5. Then learned async/await which is cleaner syntax for promises.
6. Used `try/catch` inside async functions for error handling.
7. The key idea: promises are like "I'll get back to you later" and await is "wait here until done".
