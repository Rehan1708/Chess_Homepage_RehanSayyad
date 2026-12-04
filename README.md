# Chess_Homepage_RehanSayyad
# KnightZone — Responsive Chess Homepage (Inspired by Chess.com)

A responsive, interactive chess homepage inspired by the layout and user experience of Chess.com. Built from scratch using semantic HTML5, CSS3 (Flexbox & CSS Grid), and vanilla JavaScript, featuring an original **Midnight Navy & Royal Gold** color theme and custom SVG graphics.

---

## Project Description

This project recreates the core structure and interactive flow of a modern online chess platform while maintaining an original brand identity (**KnightZone**). It demonstrates clean semantic markup, responsive layout design across desktop and mobile devices, and functional client-side interactivity without using any external templates, frameworks, or website builders.

---

## Sections Implemented

1. **Navigation Bar (`<header>`, `<nav>`):** Custom KnightZone SVG logo, navigation links with hover effects, **Log In** and **Sign Up** buttons, and a responsive mobile hamburger menu.
2. **Hero Section (`<section>`):** Main headline, tagline, platform statistics, custom SVG chessboard illustration, and prominent **Play Now** and **Practice vs Bot** buttons.
3. **Live Chessboard / Game Preview (`<section>`):** Interactive 8×8 classic wood chessboard generated with JavaScript, featuring piece selection and movement, turn status updates, **Flip Board**, **Reset Board**, and a playable **Mate-in-1 Puzzle**.
4. **Features Section (`<section>`, `<article>`):** Responsive 4-card grid highlighting **Play Online**, **Puzzles**, **Lessons**, and **Tournaments** with hover animations and interactive buttons.
5. **Call-to-Action Section (`<section>`):** High-contrast banner encouraging visitors to create a free account or play as a guest.
6. **Footer (`<footer>`):** Brand overview, Quick Links, Resources, social media icons, and educational copyright notice.

---

## Interactive JavaScript Features

- **Responsive Mobile Navigation:** Toggles the dropdown navigation menu on smaller screens and closes automatically when a link is clicked.
- **Sign Up / Log In Modal:** Interactive popup dialog that switches between Sign Up and Log In modes, validates form input, and displays confirmation alerts and notification messages.
- **Interactive 8×8 Chessboard:** Supports clicking to select and move pieces, flipping board perspective, resetting to the starting layout, and solving a back-rank Mate-in-1 puzzle.
- **Dynamic Click Feedback:** Displays toast notification messages and alerts when action buttons, feature cards, or social links are clicked.

---

## Technologies Used

- **HTML5:** Semantic structure (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3:** Custom CSS variables, Flexbox, CSS Grid (`repeat(8, minmax(0, 1fr))` for the chessboard), hover transitions, and responsive media queries (`900px` and `650px` breakpoints)
- **JavaScript (ES6):** DOM manipulation, event listeners, dynamic board rendering, and modal/notification state handling
- **SVG:** Custom lightweight vector assets for the brand logo and hero chessboard graphic

---

## Folder Structure

```text
Chess_Homepage_RehanSayyad/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── logo.svg
│   └── hero-chess.svg
└── README.md