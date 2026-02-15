# PantryPilot - Modern Recipe Generator

PantryPilot is a modern, responsive recipe website that helps users generate recipe ideas from available ingredients.
It is built as a fully client-side project using plain HTML, CSS, and JavaScript.

## Features

- Responsive layout for desktop, tablet, and mobile
- Modern UI with custom typography, gradients, and subtle animations
- Ingredient chip system (add/remove ingredients quickly)
- Preference filters:
  - Cuisine
  - Meal type
  - Max cooking time
  - Dietary requirements
- Ranked recipe results based on ingredient match and preferences
- Fallback custom recipe generation when exact matches are not found
- Save/unsave favorites with browser localStorage persistence
- Copy recipe details to clipboard
- Surprise mode for instant random recipe generation

## Tech Stack

- `index.html` - semantic page structure
- `styles.css` - design system, responsive layout, animations
- `script.js` - app logic, scoring/filtering, rendering, localStorage

## Project Structure

```text
Recipe Generator/
|- index.html
|- styles.css
|- script.js
|- README.md
```

## How to Run

1. Open the project folder.
2. Launch `index.html` in your browser.
3. Start adding ingredients and click **Generate Recipes**.

No build tools, package manager, or backend is required.

## How Recipe Matching Works

The app scores each recipe using:

- Number of matching ingredients
- Cuisine match
- Meal type match
- Time fit against selected max cooking time
- Dietary requirement compatibility

The highest scoring recipes are shown first.

## Favorites and Storage

Favorites are stored in browser localStorage using the key:

- `pantrypilot_favorites_v1`

If localStorage is unavailable (for example, strict private mode), favorites persistence may fail gracefully.

## Customization Guide

- Add or edit recipes in `script.js` inside the `recipeLibrary` array.
- Update colors, spacing, and typography variables in `styles.css` under `:root`.
- Adjust layout sections and content blocks in `index.html`.

## Suggested Next Improvements

- Add nutrition breakdown per recipe
- Add shopping list export (PDF or plain text)
- Add weekly meal planner drag-and-drop
- Connect to a real backend or AI API for dynamic recipe generation

## License

This project is created for learning and assignment use.
