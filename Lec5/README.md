# Lec 5 - Create cards with hover effects and proper spacing

## Description

This assignment is about creating product cards that look nice and have hover effects. When you move your mouse over a card, it should move up and get a bigger shadow. I made an electronics store page with product cards showing images, names, prices and a buy button.

## What I Used

- Flexbox: `display: flex`, `flex-wrap: wrap`, `gap` for card layout
- Card styling: border-radius, box-shadow, overflow hidden
- Hover effect: `transform: translateY(-12px)` to move card up
- Transition: `transition: 0.4s` for smooth animation
- Box shadow: changes on hover for a floating effect
- Object-fit: cover for making images fill the card properly
- Button styling: colored background, rounded corners, cursor pointer

## How I Thought About It

1. I wanted to make product cards, so I picked an electronics store theme.
2. Created a container div that holds all the cards using flexbox.
3. Each card is a div with an image, title, description, price and button.
4. Used `flex-wrap: wrap` so cards go to the next line on smaller screens.
5. Set `gap: 30px` between cards for nice spacing.
6. Made each card 280px wide with white background and rounded corners.
7. Added `box-shadow` to give cards a floating look.
8. The key part - added `transition: 0.4s` to the card so changes happen smoothly.
9. On `.card:hover`, I used `transform: translateY(-12px)` to move it up and increased the shadow.
10. Also added hover effect on the button to make it slightly darker when hovered.
