import Header from './components/Header/Header'
import RecipeCard from './components/RecipeCard/RecipeCard'
import Footer from './components/Footer/Footer'

import { recipes } from './data/recipes'

import './App.css'

function App() {
  const recipeCount = recipes.length

  const formattedCount = String(recipeCount).padStart(2, '0')

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="container">
          <section
            className="recipe-collection"
            aria-labelledby="recipe-collection-title"
          >
            <div className="recipe-collection__header">
              <h2
                className="recipe-collection__title"
                id="recipe-collection-title"
              >
                Recipe collection
              </h2>

              <span className="recipe-collection__count">
                {formattedCount}{' '}
                {recipeCount === 1 ? 'recipe' : 'recipes'}
              </span>
            </div>

            {recipeCount > 0 ? (
              <div className="recipe-grid">
                {recipes.map((recipe, index) => (
                  <RecipeCard
                    key={recipe.id}
                    name={recipe.name}
                    category={recipe.category}
                    time={recipe.time}
                    timeNote={recipe.timeNote}
                    image={recipe.image}
                    ingredients={recipe.ingredients}
                    veg={recipe.veg}
                    priority={index < 4}
                  />
                ))}
              </div>
            ) : (
              <p className="recipe-collection__empty">
                No recipes found.
              </p>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App