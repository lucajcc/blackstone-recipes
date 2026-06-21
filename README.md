# Live-Fire Cook Index

A static GitHub Pages starter for outdoor cooking recipes. The site is built to be easy to extend with more recipes later.

## What is included

- `index.html` - the shell and layout
- `styles.css` - dark ember palette and the heat-badge system
- `recipes.js` - the recipe data, including the current Blackstone filets + salmon cook plan
- `app.js` - renders the recipe index and detail view

## Add a new recipe

1. Open `recipes.js`.
2. Duplicate the existing recipe object in the `RECIPES` array.
3. Change the `id`, `title`, `summary`, zones, ingredients, prep, timeline, and doneness data.
4. Commit and push to GitHub.

The index updates automatically because the page reads from the array at runtime.

## Notes

- Use ASCII-style cook times and temperatures in the data file so the content stays easy to scan.
- The heat badge classes are persistent across the site:
  - `high`
  - `medium`
  - `low`
  - `off`
  - `sear`

## Publish with GitHub Pages

1. Create a repository.
2. Put these files at the repository root.
3. Enable GitHub Pages from the repository settings.
4. Select the branch and root folder.

## Source recipe

The first recipe was structured from the uploaded cook guide for the Blackstone 4-zone filet mignon and salmon plan.
