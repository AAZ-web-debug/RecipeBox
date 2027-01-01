import { render, screen } from '@testing-library/react'

import userEvent from '@testing-library/user-event'

import { describe, expect, it } from 'vitest'

import Header from '../components/Header/Header'

describe('Header component', () => {
  it('renders RecipeBox branding and tagline', () => {
    render(<Header />)

    expect(
      screen.getByRole('link', {
        name: 'RecipeBox home',
      }),
    ).toHaveAttribute('href', '/')

    expect(screen.getByText('RecipeBox')).toBeInTheDocument()

    expect(screen.getByText('Good food.')).toBeInTheDocument()

    expect(
      screen.getByText('Beautifully planned.'),
    ).toBeInTheDocument()
  })

  it('starts with the light theme by default', () => {
    render(<Header />)

    expect(document.documentElement).toHaveAttribute(
      'data-theme',
      'light',
    )

    expect(
      screen.getByRole('button', {
        name: 'Switch to dark mode',
      }),
    ).toBeInTheDocument()
  })

  it('switches to dark mode', async () => {
    const user = userEvent.setup()

    render(<Header />)

    await user.click(
      screen.getByRole('button', {
        name: 'Switch to dark mode',
      }),
    )

    expect(document.documentElement).toHaveAttribute(
      'data-theme',
      'dark',
    )

    expect(
      screen.getByRole('button', {
        name: 'Switch to light mode',
      }),
    ).toBeInTheDocument()
  })

  it('switches back to light mode', async () => {
    const user = userEvent.setup()

    render(<Header />)

    await user.click(screen.getByRole('button'))
    await user.click(screen.getByRole('button'))

    expect(document.documentElement).toHaveAttribute(
      'data-theme',
      'light',
    )

    expect(localStorage.getItem('recipebox-theme')).toBe(
      'light',
    )
  })

  it('persists the selected theme in localStorage', async () => {
    const user = userEvent.setup()

    render(<Header />)

    await user.click(screen.getByRole('button'))

    expect(localStorage.getItem('recipebox-theme')).toBe(
      'dark',
    )
  })
})