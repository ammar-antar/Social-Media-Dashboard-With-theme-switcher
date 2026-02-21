/* ===================================
   THEME SWITCHER - JavaScript Logic
   =================================== */

// Get the toggle button element
const themeToggle = document.getElementById("themeToggle");
const toggleLabel = document.getElementById("toggleLabel");

// STEP 1: Check if user has a saved theme preference in localStorage
// localStorage persists data even after the page refreshes
const savedTheme = localStorage.getItem("theme") || "light";

// STEP 2: Apply the saved theme on page load
document.documentElement.setAttribute("data-theme", savedTheme);
// STEP 3: Update the toggle button visual state
if (savedTheme === "dark") {
  themeToggle.classList.add("active");
  toggleLabel.textContent = `Light Mode`;
}

// ===================================
// EVENT LISTENER: Handle theme toggle clicks
// ===================================

themeToggle.addEventListener("click", function () {
  // Get the current theme from the HTML element
  const currentTheme = document.documentElement.getAttribute("data-theme");

  toggleLabel.textContent = `${currentTheme} Mode`;
  // Determine the new theme (switch between light and dark)
  const newTheme = currentTheme === "light" ? "dark" : "light";
  // STEP A: Update the HTML element's data-theme attribute
  // This triggers all the CSS variable changes
  document.documentElement.setAttribute("data-theme", newTheme);

  // STEP B: Save the new theme preference to localStorage
  // This persists the choice across page refreshes
  localStorage.setItem("theme", newTheme);

  // STEP C: Toggle the "active" class on the button
  // This moves the visual circle in the toggle switch
  themeToggle.classList.toggle("active");
});

/* ===================================
   HOW THIS WORKS - EXPLANATION
   ===================================

   1. CSS VARIABLES: In style.css, we define color variables in :root
      These colors change when [data-theme="dark"] is applied

   2. localStorage: Stores the theme choice so it persists after refresh
      Without this, theme resets every time you reload

   3. data-theme attribute: The bridge between CSS and JavaScript
      By changing this attribute, CSS automatically applies the right colors

   4. Button visual state: The "active" class moves the toggle circle
      Using CSS transitions for smooth animation

   Flow on page load:
   - Check localStorage for saved theme
   - Apply it to HTML element
   - Update button visual state
   - Page displays with correct colors

   Flow on button click:
   - Switch the theme value
   - Update HTML attribute (colors change immediately)
   - Save new theme to localStorage (persists on refresh)
   - Update button visual state (animate the circle)

   ===================================
*/
