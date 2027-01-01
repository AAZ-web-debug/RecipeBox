import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

import './IngredientList.css'

function IngredientList({
  ingredients,
  recipeName,
  previewCount = 3,
}) {
  const [isExpanded, setIsExpanded] = useState(false)

  const listId = useId()

  const hasMoreIngredients = ingredients.length > previewCount

  const remainingCount = ingredients.length - previewCount

  const visibleIngredients = isExpanded
    ? ingredients
    : ingredients.slice(0, previewCount)

  function handleToggle() {
    setIsExpanded((currentValue) => !currentValue)
  }

  const toggleLabel = isExpanded
    ? 'Show less'
    : `${remainingCount} more ${
        remainingCount === 1 ? 'ingredient' : 'ingredients'
      }`

  return (
    <div className="ingredient-list">
      <ul
        className="ingredient-list__items"
        id={listId}
        aria-label={`Ingredients for ${recipeName}`}
      >
        {visibleIngredients.map((ingredient, index) => (
          <li
            className="ingredient-list__item"
            key={`${ingredient}-${index}`}
          >
            {ingredient}
          </li>
        ))}
      </ul>

      {hasMoreIngredients && (
        <button
          type="button"
          className="ingredient-list__toggle"
          onClick={handleToggle}
          aria-expanded={isExpanded}
          aria-controls={listId}
          aria-label={`${toggleLabel} for ${recipeName}`}
        >
          <span>{toggleLabel}</span>

          <ChevronDown
            className="ingredient-list__chevron"
            size={16}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  )
}

export default IngredientList