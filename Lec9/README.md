# Lec 9 - Convert a desktop page into a responsive page

## Description

This assignment is about taking a desktop-only layout and making it work on all screen sizes using media queries. The key concept is `@media (max-width: ...)` which lets us apply different CSS styles based on screen width.

## What I Used

- Desktop layout: multi-column layout using float or flexbox
- Media query: `@media (max-width: 768px)` for tablets
- Media query: `@media (max-width: 480px)` for phones
- Viewport meta tag: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- Percentage widths instead of fixed pixel widths
- `max-width` to prevent content from being too wide

## How I Thought About It

1. First I built the page for desktop - a two column layout with sidebar and main content.
2. Added the viewport meta tag in `<head>` - this is very important for mobile.
3. Used percentage widths so content is somewhat flexible.
4. Then added media queries at the bottom of CSS.
5. For tablets (768px and below), I made the columns stack vertically.
6. For phones (480px and below), I reduced padding and font sizes.
7. The sidebar becomes full width on smaller screens.
8. Images get `max-width: 100%` so they don't overflow on small screens.
