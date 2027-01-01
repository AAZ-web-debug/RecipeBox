import { useId, useState } from 'react'
import { Clock3, ImageOff } from 'lucide-react'

import IngredientList from '../IngredientList/IngredientList'

import './RecipeCard.css'

function RecipeCard({
  name,
  category,
  time,
  timeNote,
  image,
  ingredients,
  veg,
  priority = false,
}) {
  const [failedImage, setFailedImage] = useState(null)

  const titleId = useId()

  const imageUnavailable = !image || failedImage === image

  const hasCookingTime = Number.isFinite(time) && time > 0

  const hasDietaryInformation = typeof veg === 'boolean'

  const dietaryLabel = veg ? 'Veg' : 'Non-veg'

  const dietaryClass = veg
    ? 'recipe-card__diet--veg'
    : 'recipe-card__diet--non-veg'

  return (
    <article
      className="recipe-card"
      aria-labelledby={titleId}
    >
      <div className="recipe-card__media">
        {imageUnavailable ? (
          <div className="recipe-card__image-fallback">
            <ImageOff
              size={32}
              strokeWidth={1.4}
              aria-hidden="true"
            />

            <span>Image unavailable</span>
          </div>
        ) : (
          <img
            className="recipe-card__image"
            src={image}
            alt={name}
            width="716"
            height="537"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailedImage(image)}
          />
        )}
      </div>

      <div className="recipe-card__content">
        <div className="recipe-card__metadata">
          <span className="recipe-card__category">
            {category}
          </span>

          {hasCookingTime && (
            <span className="recipe-card__time">
              <Clock3
                size={15}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              <span>{time} min</span>
            </span>
          )}

          {hasDietaryInformation && (
            <span
              className={`recipe-card__diet ${dietaryClass}`}
            >
              <span
                className="recipe-card__diet-symbol"
                aria-hidden="true"
              />

              <span>{dietaryLabel}</span>
            </span>
          )}
        </div>

        <h3
          className="recipe-card__title"
          id={titleId}
        >
          {name}
        </h3>

        {timeNote && (
          <p className="recipe-card__time-note">
            {timeNote}
          </p>
        )}

        <IngredientList
          ingredients={ingredients}
          recipeName={name}
        />
      </div>
    </article>
  )
}

export default RecipeCard