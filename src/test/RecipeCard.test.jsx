import {
  fireEvent,
  render,
  screen,
} from '@testing-library/react'

import { describe, expect, it } from 'vitest'

import RecipeCard from '../components/RecipeCard/RecipeCard'

const sampleRecipe = {
  name: 'Vegetable Pulao',
  category: 'Lunch',
  time: 25,
  image: '/images/pulao.webp',
  veg: true,
  ingredients: [
    'Rice',
    'Carrots',
    'Peas',
    'Cumin',
    'Salt',
  ],
}

describe('RecipeCard component', () => {
  it('renders recipe information received through props', () => {
    render(<RecipeCard {...sampleRecipe} />)

    expect(
      screen.getByRole('heading', {
        name: sampleRecipe.name,
      }),
    ).toBeInTheDocument()

    expect(screen.getByText('Lunch')).toBeInTheDocument()

    expect(screen.getByText('25 min')).toBeInTheDocument()

    expect(screen.getByText('Rice')).toBeInTheDocument()
  })

  it('renders the correct recipe image and alternative text', () => {
    render(<RecipeCard {...sampleRecipe} />)

    const image = screen.getByRole('img', {
      name: sampleRecipe.name,
    })

    expect(image).toHaveAttribute('src', sampleRecipe.image)

    expect(image).toHaveAttribute('alt', sampleRecipe.name)
  })

  it('updates displayed information when props change', () => {
    const { rerender } = render(
      <RecipeCard {...sampleRecipe} />,
    )

    rerender(
      <RecipeCard
        {...sampleRecipe}
        name="Tomato Pasta"
        category="Dinner"
        time={30}
      />,
    )

    expect(
      screen.getByRole('heading', {
        name: 'Tomato Pasta',
      }),
    ).toBeInTheDocument()

    expect(screen.getByText('Dinner')).toBeInTheDocument()

    expect(screen.getByText('30 min')).toBeInTheDocument()

    expect(
      screen.queryByText('Vegetable Pulao'),
    ).not.toBeInTheDocument()
  })

  it('displays a vegetarian indicator', () => {
    render(<RecipeCard {...sampleRecipe} />)

    expect(screen.getByText('Veg')).toBeInTheDocument()

    expect(
      screen.queryByText('Non-veg'),
    ).not.toBeInTheDocument()
  })

  it('displays a non-vegetarian indicator', () => {
    render(
      <RecipeCard
        {...sampleRecipe}
        veg={false}
      />,
    )

    expect(screen.getByText('Non-veg')).toBeInTheDocument()

    expect(
      screen.queryByText('Veg'),
    ).not.toBeInTheDocument()
  })

  it('displays additional cooking time information', () => {
    render(
      <RecipeCard
        {...sampleRecipe}
        timeNote="Using cooked rice"
      />,
    )

    expect(
      screen.getByText('Using cooked rice'),
    ).toBeInTheDocument()
  })

  it('handles missing cooking time and dietary information', () => {
    const { container } = render(
      <RecipeCard
        {...sampleRecipe}
        time={undefined}
        veg={undefined}
      />,
    )

    const metadata = container.querySelector(
      '.recipe-card__metadata',
    )

    expect(metadata).toBeInTheDocument()

    expect(metadata).toHaveTextContent(/^Lunch$/)

    expect(
      container.querySelector('.recipe-card__time'),
    ).not.toBeInTheDocument()

    expect(
      container.querySelector('.recipe-card__diet'),
    ).not.toBeInTheDocument()

    expect(screen.getByText('Lunch')).toBeInTheDocument()

    expect(screen.getByText('Cumin')).toBeInTheDocument()
  })

  it('shows a fallback when the recipe image fails', () => {
    render(<RecipeCard {...sampleRecipe} />)

    const image = screen.getByRole('img', {
      name: sampleRecipe.name,
    })

    fireEvent.error(image)

    expect(
      screen.getByText('Image unavailable'),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('img'),
    ).not.toBeInTheDocument()
  })
})