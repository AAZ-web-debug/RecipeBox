import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import App from '../App'
import { recipes } from '../data/recipes'

vi.mock('../data/recipes', async (importOriginal) => {
  const originalModule = await importOriginal()

  return {
    recipes: [...originalModule.recipes],
  }
})

const originalRecipes = [...recipes]

afterEach(() => {
  recipes.splice(0, recipes.length, ...originalRecipes)
})

describe('RecipeBox application', () => {
  it('renders the main recipe collection heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: 'Recipe collection',
      }),
    ).toBeInTheDocument()
  })

  it('renders all eight recipes from the local dataset', () => {
    render(<App />)

    expect(screen.getAllByRole('article')).toHaveLength(8)

    expect(screen.getByText('08 recipes')).toBeInTheDocument()

    recipes.forEach((recipe) => {
      expect(
        screen.getByRole('heading', {
          name: recipe.name,
        }),
      ).toBeInTheDocument()
    })
  })

  it('automatically renders an additional recipe from data', () => {
    recipes.push({
      id: 'test-ninth-recipe',
      name: 'Vegetable Sandwich',
      category: 'Breakfast',
      time: 15,
      image: '/images/sandwich.webp',
      veg: true,
      ingredients: [
        'Bread',
        'Cucumber',
        'Tomato',
        'Butter',
      ],
    })

    render(<App />)

    expect(screen.getAllByRole('article')).toHaveLength(9)

    expect(screen.getByText('09 recipes')).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Vegetable Sandwich',
      }),
    ).toBeInTheDocument()
  })

  it('displays an empty state when no recipes exist', () => {
    recipes.splice(0, recipes.length)

    render(<App />)

    expect(
      screen.getByText('No recipes found.'),
    ).toBeInTheDocument()

    expect(screen.queryAllByRole('article')).toHaveLength(0)

    expect(screen.getByText('00 recipes')).toBeInTheDocument()
  })

  it('maintains independent ingredient expansion state', async () => {
    const user = userEvent.setup()

    render(<App />)

    const firstCard = screen.getByRole('article', {
      name: 'Masala Dosa',
    })

    const secondCard = screen.getByRole('article', {
      name: 'Avocado Toast with Eggs',
    })

    const firstButton = within(firstCard).getByRole('button')
    const secondButton = within(secondCard).getByRole('button')

    await user.click(firstButton)

    expect(firstButton).toHaveAttribute('aria-expanded', 'true')

    expect(secondButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(secondButton)

    expect(firstButton).toHaveAttribute('aria-expanded', 'true')
    expect(secondButton).toHaveAttribute('aria-expanded', 'true')

    await user.click(firstButton)

    expect(firstButton).toHaveAttribute('aria-expanded', 'false')
    expect(secondButton).toHaveAttribute('aria-expanded', 'true')
  })
})