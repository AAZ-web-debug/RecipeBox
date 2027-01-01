# RecipeBox

*Good food. Beautifully planned.*

RecipeBox is a React project for my four-week SkillMe Frontend Engineering internship. In Week 1, you can browse eight dishes across breakfast, lunch, dinner and dessert, check cooking times and expand each ingredient list independently.

![RecipeBox in light mode with all eight recipe cards](docs/screenshots/desktop-light.webp)

## Week 1 · Components and props

- `App` maps the local data to a responsive CSS Grid using each recipe's unique ID as its key.
- `Header` displays the RecipeBox wordmark and tagline. The theme switcher saves your preference in local storage.
- `RecipeCard` receives its content through props, including the photograph, category, cooking time and vegetarian indicator.
- `IngredientList` receives an array and renders a three-item preview. A keyboard-accessible button reveals the remaining ingredients.

The grid uses one column below 600px, two from 600px, three from 900px and four from 1200px. The interface supports reduced motion and includes a fallback for missing images.

## Run locally

Tested with Node.js 24 and npm 11.

```sh
git clone https://github.com/AAZ-web-debug/RecipeBox.git
cd RecipeBox
npm ci
npm run dev
```

Open the local URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check code with ESLint |
| `npm test` | Run the test suite once |
| `npm run test:watch` | Rerun tests during development |
| `npm run build` | Build the production site in `dist/` |
| `npm run preview` | Preview the production build locally |

## Add a card

Place a photo in `public/images/` and add an object to the array in [recipes.js](src/data/recipes.js). Use a unique `id`, a `name`, a `category`, a numeric `time` in minutes, an `image` path, an `ingredients` array and a Boolean `veg` flag. Use `timeNote` for details such as overnight freezing.

The grid and count update automatically. If you permanently change the collection size, update the Week 1 count expectations in [App.test.jsx](src/test/App.test.jsx) and [recipes.test.js](src/test/recipes.test.js).

## Verification

All 32 tests in six files passed for Week 1. The suite uses Vitest, React Testing Library and jsdom. It covers rendering a ninth recipe, empty results, prop changes, ingredient expansion, theme storage, image failures and local data integrity.

I also checked keyboard navigation, theme persistence after reopening the page, back-to-top navigation and responsive layouts in the browser.

## More screenshots

<details>
<summary>Dark theme and expanded ingredient lists</summary>

![Dark theme on desktop](docs/screenshots/desktop-dark.webp)

![Two cards expanded independently](docs/screenshots/ingredients.webp)

</details>

<details>
<summary>Mobile layouts</summary>

<img src="docs/screenshots/mobile-light.webp" alt="RecipeBox in light mode on mobile" width="300">
<img src="docs/screenshots/mobile-dark.webp" alt="RecipeBox in dark mode on mobile" width="300">

</details>

## Roadmap

| Week | Milestone | Status |
| --- | --- | --- |
| 1 | Recipe cards, props, ingredient lists and dietary badges | Implemented |
| 2 | Live search, category and time filters, favourites | Planned |
| 3 | TheMealDB search, recipe pages, measurements and cooking instructions | Planned |
| 4 | Weekly meal planning, shopping list, persistence and deployment | Planned |

Built with React, Vite, JavaScript and CSS. Icons by Lucide. Fraunces and DM Sans are served locally through Fontsource. Food images are AI-generated illustrations of the dishes.

**Aditya Anand Zalke** · [GitHub](https://github.com/AAZ-web-debug) · [Portfolio](https://adityazalke.vercel.app/)
