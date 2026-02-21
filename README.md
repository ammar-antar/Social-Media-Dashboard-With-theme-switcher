# Social Media Dashboard with Theme Switcher

Responsive social media dashboard with light/dark theme toggle and localStorage persistence.

## Features

- 🎨 Light/dark theme switcher
- 💾 Theme persists across sessions
- 📱 Responsive (mobile, tablet, desktop)
- ⌨️ Keyboard accessible
- 🖼️ 4 social platform cards + 8 overview stat cards
 ## Links
- **Solution:** [https://github.com/ammar-antar/Social-Media-Dashboard-With-theme-switcher]
- **Live Site:** [https://ammar-antar.github.io/Social-Media-Dashboard-With-theme-switcher/]

## Tech Stack

- HTML5 (semantic markup)
- CSS3 (custom properties, Grid, Flexbox)
- Vanilla JavaScript (no frameworks)

## How Theme Switching Works

1. CSS variables defined in `:root` and `[data-theme="dark"]`
2. JavaScript toggles `data-theme` attribute on page load and button click
3. localStorage saves preference for persistence

```javascript
localStorage.setItem("theme", "dark");
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
```
## Author

- Frontend Mentor: [@ammar-antar](https://www.frontendmentor.io/profile/ammar-antar)


