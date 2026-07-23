# Lec 8 - Create a responsive image gallery using Grid

## Description

This assignment is about using CSS Grid to create an image gallery. The gallery should automatically adjust the number of columns based on screen size. CSS Grid is great for this because of `auto-fit` and `minmax()` which handle responsiveness automatically.

## What I Used

- CSS Grid: `display: grid`
- `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))` for responsive columns
- `gap` for spacing between images
- `object-fit: cover` to make images fill their container
- Hover effect: slight zoom with `transform: scale(1.05)`

## How I Thought About It

1. I wanted a photo gallery, so I picked a nature photography theme.
2. Created a grid container div and put image items inside it.
3. Set `display: grid` on the container.
4. The magic line is `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))` - this means each column is at least 250px wide and the grid automatically decides how many columns fit.
5. Used `gap: 15px` for spacing between grid items.
6. Each image has `width: 100%` and `object-fit: cover` so they fill the grid cell nicely.
7. Added a small hover zoom effect for interactivity.
8. No media queries needed - Grid handles the responsive layout by itself.
