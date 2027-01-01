import {
  render,
  screen,
  within,
} from '@testing-library/react'

import userEvent from '@testing-library/user-event'

import { describe, expect, it } from 'vitest'

import IngredientList from '../components/IngredientList/IngredientList'

const ingredients = [
  'Rice',
  'Potatoes',
  'Onion',
  'Salt',
  'Turmeric',
  'Curry leaves',
]

const recipeName = 'Sample Recipe'

describe('IngredientList component', () => {
  it('renders ingredients inside a semantic unordered list', () => {
    render(
      <IngredientList
        ingredients={ingredients}
        recipeName={recipeName}
      />,
    )

    const list = screen.getByRole('list', {
      name: 'Ingredients for Sample Recipe',
    })

    expect(list.tagName).toBe('UL')

    expect(
      within(list).getAllByRole('listitem'),
    ).toHaveLength(3)
  })

  it('shows the correct ingredient preview and remaining count', () => {
    render(
      <IngredientList
        ingredients={ingredients}
        recipeName={recipeName}
      />,
    )

    expect(screen.getByText('Rice')).toBeInTheDocument()
    expect(screen.getByText('Potatoes')).toBeInTheDocument()
    expect(screen.getByText('Onion')).toBeInTheDocument()

    expect(
      screen.getByText('3 more ingredients'),
    ).toBeInTheDocument()

    expect(screen.getByRole('button')).toHaveAttribute(
      'aria-expanded',
      'false',
    )

    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })

  it('expands to reveal all ingredients', async () => {
    const user = userEvent.setup()

    render(
      <IngredientList
        ingredients={ingredients}
        recipeName={recipeName}
      />,
    )

    const button = screen.getByRole('button')

    await user.click(button)

    expect(button).toHaveAttribute('aria-expanded', 'true')

    expect(screen.getByText('Show less')).toBeInTheDocument()

    expect(screen.getAllByRole('listitem')).toHaveLength(6)
  })

  it('collapses the expanded ingredient list', async () => {
    const user = userEvent.setup()

    render(
      <IngredientList
        ingredients={ingredients}
        recipeName={recipeName}
      />,
    )

    const button = screen.getByRole('button')

    await user.click(button)
    await user.click(button)

    expect(button).toHaveAttribute('aria-expanded', 'false')

    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })

  it('hides the expansion button for short ingredient lists', () => {
    render(
      <IngredientList
        ingredients={['Milk', 'Sugar']}
        recipeName={recipeName}
      />,
    )

    expect(screen.getAllByRole('listitem')).toHaveLength(2)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('supports a custom preview count and singular label', () => {
    render(
      <IngredientList
        ingredients={ingredients}
        recipeName={recipeName}
        previewCount={5}
      />,
    )

    expect(screen.getAllByRole('listitem')).toHaveLength(5)

    expect(
      screen.getByText('1 more ingredient'),
    ).toBeInTheDocument()
  })
})