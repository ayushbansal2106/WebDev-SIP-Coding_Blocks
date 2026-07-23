# Lec 22 - Fetch API data and display it on the webpage

## Description

This assignment is about using the Fetch API to get data from an external API and display it on the webpage. We use `fetch()` to make HTTP requests and render the response as HTML cards. We use JSONPlaceholder as a free fake API.

## What I Used

- `fetch(url)` to make GET requests
- `.then()` and `.json()` to handle the response
- `async/await` for cleaner syntax
- JSONPlaceholder API (`https://jsonplaceholder.typicode.com`)
- Dynamic HTML generation from fetched data
- Loading state while data is being fetched

## How I Thought About It

1. Used `fetch()` to call the JSONPlaceholder API endpoint.
2. The API returns JSON data (array of objects).
3. Converted the response to JSON using `.json()`.
4. Looped through the data and created HTML cards for each item.
5. Added a loading message that shows while we wait for the data.
6. Used try/catch to handle any errors (like network issues).
