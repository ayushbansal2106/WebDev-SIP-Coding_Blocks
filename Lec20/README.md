# Lec 20 - Add, update, delete, and store data in browser

## Description

This assignment is about using the browser's LocalStorage to save data that persists even after the page is refreshed. We build a simple Todo app that lets you add, complete, delete tasks and stores them in localStorage.

## What I Used

- `localStorage.setItem(key, value)` to save data
- `localStorage.getItem(key)` to read data
- `JSON.stringify()` to convert array/object to string (localStorage only stores strings)
- `JSON.parse()` to convert string back to array/object
- DOM manipulation to render the tasks

## How I Thought About It

1. Created an HTML page with input field, add button, and a list area.
2. When user adds a task, I push it to a JavaScript array.
3. Then I save the array to localStorage using `JSON.stringify()`.
4. On page load, I read from localStorage and display saved tasks.
5. Each task has a delete button that removes it from the array and updates localStorage.
6. The cool thing about localStorage is data stays even after closing the browser.
