# Lec 29 - Design schema and RESTful routes for a blog app

## Description

This assignment is about planning the structure (schema) and API routes for a blog application before writing code. We define what data a blog post needs and what URLs/endpoints the API should have. This is the design/planning phase.

## Blog Post Schema

```
Post {
    id: Number (auto generated)
    title: String (required)
    content: String (required)
    author: String (required)
    category: String
    createdAt: Date (auto generated)
}
```

## RESTful API Routes

| Method | Route          | Description          |
|--------|----------------|----------------------|
| GET    | /posts         | Get all blog posts   |
| GET    | /posts/:id     | Get a single post    |
| POST   | /posts         | Create a new post    |
| PUT    | /posts/:id     | Update a post        |
| DELETE | /posts/:id     | Delete a post        |

## How I Thought About It

1. First decided what a blog post needs - title, content, author, category, date.
2. Then planned the API routes following REST conventions:
   - GET for reading data
   - POST for creating new data
   - PUT for updating existing data
   - DELETE for removing data
3. Used `:id` in the URL to identify which specific post we're working with.
4. REST means we use the HTTP methods (GET, POST, PUT, DELETE) to indicate what action we want.
5. All routes are centered around the `/posts` resource.
6. This planning step makes the actual coding much easier.
