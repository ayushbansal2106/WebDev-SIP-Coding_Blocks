# Lec 7 - Build responsive card sections using Flexbox

## Description

This assignment is about using CSS Flexbox to create a card-based layout. The cards should be responsive - they adjust based on screen size. I made a blog page with article cards that wrap nicely on different screen sizes using `flex-wrap`.

## What I Used

- Flexbox: `display: flex`, `flex-wrap: wrap`, `justify-content: center`, `gap`
- Card styling: padding, border-radius, box-shadow
- Responsive behavior through flex-wrap (no media query needed for basic wrapping)
- Simple color scheme and clean layout

## How I Thought About It

1. I needed to show flexbox usage, so a blog card layout made sense.
2. Created a container div and set `display: flex` on it.
3. Used `flex-wrap: wrap` so cards automatically go to the next row when there's not enough space.
4. Set a fixed width on each card (around 300px) so they wrap naturally.
5. Used `gap` for spacing between cards instead of margin on each card.
6. Added some basic card styling - white background, shadow, rounded corners.
7. The beauty of flexbox is that the cards are responsive without any media queries because of flex-wrap.
