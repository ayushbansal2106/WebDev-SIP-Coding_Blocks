# Lec 21 - Rebuild a DOM feature using jQuery

## Description

This assignment is about using jQuery library to do DOM manipulation. jQuery makes it easier to select elements, handle events, and add effects with shorter syntax. We rebuild some of the same features from Lec 19 but using jQuery instead of vanilla JavaScript.

## What I Used

- jQuery CDN link
- `$()` selector (same as document.querySelector)
- `.on("click", ...)` for event handling
- `.html()` and `.text()` to change content
- `.addClass()` / `.removeClass()` / `.toggleClass()`
- `.fadeIn()`, `.fadeOut()`, `.slideToggle()` for effects
- `.append()` to add new elements

## How I Thought About It

1. Added jQuery CDN in the HTML file.
2. Used `$()` instead of `document.getElementById()` - much shorter.
3. Used `.on("click", function)` instead of `addEventListener`.
4. jQuery effects like `fadeToggle` and `slideToggle` are built-in, no custom CSS needed.
5. The `$` symbol is just a shorthand for jQuery functions.
6. Everything is wrapped in `$(document).ready()` to make sure HTML loads first.
