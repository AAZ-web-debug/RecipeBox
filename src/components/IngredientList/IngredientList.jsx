import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

import './IngredientList.css'

function IngredientList({
  ingredients,
  recipeName,
  previewCount = 3,
}) {
  const [isExpanded, setIsExpanded] = useState(false)

  const additionalListId = useId()

  const previewIngredients = ingredients.slice(0, previewCount)
  const additionalIngredients = ingredients.slice(previewCount)

  const remainingCount = additionalIngredients.length
  const hasMoreIngredients = remainingCount > 0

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
        aria-label={`Ingredients for ${recipeName}`}
      >
        {previewIngredients.map((ingredient, index) => (
          <li
            className="ingredient-list__item"
            key={`${ingredient}-${index}`}
          >
            {ingredient}
          </li>
        ))}
      </ul>

      {hasMoreIngredients && (
        <>
          <div
            className="ingredient-list__expandable"
            id={additionalListId}
            data-expanded={isExpanded}
            aria-hidden={!isExpanded}
          >
            <div className="ingredient-list__overflow">
              <ul
                className="ingredient-list__items ingredient-list__additional"
                aria-label={`Additional ingredients for ${recipeName}`}
              >
                {additionalIngredients.map((ingredient, index) => (
                  <li
                    className="ingredient-list__item"
                    key={`${ingredient}-${index}`}
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            className="ingredient-list__toggle"
            onClick={handleToggle}
            aria-expanded={isExpanded}
            aria-controls={additionalListId}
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
        </>
      )}
    </div>
  )
}

export default IngredientList