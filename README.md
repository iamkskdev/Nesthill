# Northwind

A mobile-first website for **Northwind**, a fictional web design studio. This is a concept project I'm building to practice responsive layouts, semantic HTML, and vanilla JavaScript.

> 🚧 **Almost done.** Everything is built except the footer and the toast notification.

**Live preview:** https://iamkskdev.github.io/northwind/

## About this project

Northwind is not a real company. The business, copy, statistics, and testimonials are all placeholder content so I can focus on design and code. The goal is a clean, accessible site that works well on phones first and scales up to desktop.

## Built with

- HTML5 (semantic elements)
- CSS3 (flexbox, grid, custom properties, `rem` units, `min-width` media queries)
- JavaScript (ES modules)
- [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3) via Google Fonts

## What's done

- [x] Responsive navbar, fixed to the top, with a hamburger menu on small screens
- [x] Hero section with call-to-action buttons and a stats row
- [x] About section with image and text layout
- [x] Services section
- [x] Projects section
- [x] Testimonials section, rendered from a JavaScript array using `filter` and `map`
- [x] FAQ section
- [x] Contact form
- [x] Mobile-first CSS with a single desktop breakpoint at 768px
- [x] Colors managed with CSS custom properties
- [x] Hover animations on buttons

## Roadmap

- [ ] Footer
- [ ] Toast notification (form feedback)
- [ ] Accessibility pass: keyboard navigation, focus styles, and screen reader testing
- [ ] Final responsive check on real devices

## What I'm practicing

- Writing mobile-first CSS and adding desktop styles with `min-width` media queries
- Building layouts with flexbox, grid, and `gap`
- Using relative units (`rem`, `ch`) instead of fixed pixel sizes
- Semantic, accessible HTML
- Organizing JavaScript into modules and rendering content from data with array methods
- Using Git and deploying with GitHub Pages

## Project structure

```
├── index.html
├── Styles/
│   └── style.css
├── Scripts/
│   ├── script.js
│   └── Testimonial.js
└── assets/
    ├── icon/
    └── images/
        └── avatars/
```

## Credits

- About section Photo by [Moe Magners](https://www.pexels.com/@moe-magners/) on [Pexels](https://www.pexels.com/photo/7495291/)
- Font: Source Sans 3 (Google Fonts)