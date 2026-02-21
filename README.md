# Social Media Dashboard with Theme Switcher

Responsive social media dashboard with light/dark theme toggle and localStorage persistence.

## Features

- 🎨 Light/dark theme switcher
- 💾 Theme persists across sessions
- 📱 Responsive (mobile, tablet, desktop)
- ⌨️ Keyboard accessible
- 🖼️ 4 social platform cards + 8 overview stat cards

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

- Frontend Mentor: [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- GitHub: [Repository](https://github.com/yourusername/social-media-dashboard)


