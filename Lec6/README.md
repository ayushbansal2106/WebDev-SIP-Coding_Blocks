# Lec 6 - Create a responsive navigation menu

## Description

This assignment is about creating a navigation menu that works on both desktop and mobile. On desktop the nav links appear in a horizontal row. On mobile (below 768px) the links stack vertically. I made a Tech Club webpage with a responsive navbar, hero section, event cards, and stats section.

## What I Used

- Flexbox navbar: `display: flex`, `justify-content: center`
- Media query: `@media (max-width: 768px)` to change layout on small screens
- `flex-direction: column` for stacking items vertically on mobile
- Hover effect on nav links: color change on hover
- Card layout for events using flexbox
- Stats boxes with colored background

## How I Thought About It

1. I picked a Tech Club theme for the page.
2. Created a header with club name and tagline.
3. Built the navbar using `<nav>` with a `<ul>` list of links.
4. Styled the navbar with flexbox - links appear in a row with `display: flex`.
5. Removed default list styling with `list-style: none`.
6. Added hover color change on links using `.navbar a:hover`.
7. Created a hero section with welcome message.
8. Added event cards and stats boxes, also using flexbox layout.
9. The important part - added `@media (max-width: 768px)` at the bottom of CSS.
10. Inside the media query, changed `flex-direction` to `column` for navbar, cards and stats.
11. This makes everything stack vertically on smaller screens instead of being side by side.
