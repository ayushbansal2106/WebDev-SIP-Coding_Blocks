# Lec 43 - Create components and render dynamic lists

## Description

This assignment is about building React functional components and rendering dynamic lists from arrays using JavaScript's `.map()` function. Components allow us to split UI into independent, reusable pieces, and dynamic rendering lets us display lists of data easily.

## What I Used

- React Functional Components (`Header`, `ItemCard`, `ItemList`, `App`)
- React State (`useState`) to add and filter items dynamically
- Array `.map()` method to loop over lists and render JSX
- `key` prop for each list item (required by React)
- Simple JSX syntax and styling

## How I Thought About It

1. Break the user interface down into simple building block components: a Header, an ItemCard for individual items, and an ItemList container.
2. Store the array of item objects in React state with `useState`.
3. Use `.map()` to iterate over the array and return an `<ItemCard />` component for every item.
4. Pass item data down to child components using `props` (like `title={item.name}`).
5. Add a simple input to allow adding new items to the dynamic list live on screen!
