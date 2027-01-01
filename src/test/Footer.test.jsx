import { render, screen } from '@testing-library/react'

import userEvent from '@testing-library/user-event'

import { describe, expect, it } from 'vitest'

import Footer from '../components/Footer/Footer'

describe('Footer component', () => {
  it('displays the brand and current copyright year', () => {
    render(<Footer />)

    const currentYear = new Date().getFullYear()

    expect(screen.getByText('RecipeBox')).toBeInTheDocument()

    expect(
      screen.getByText(`© ${currentYear} Aditya Anand Zalke`),
    ).toBeInTheDocument()
  })

  it('scrolls to the top when the button is clicked', async () => {
    const user = userEvent.setup()

    render(<Footer />)

    await user.click(
      screen.getByRole('button', {
        name: 'Back to top',
      }),
    )

    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: 'smooth',
    })
  })

  it('respects reduced-motion preferences', async () => {
    const user = userEvent.setup()

    window.matchMedia.mockReturnValue({
      matches: true,
    })

    render(<Footer />)

    await user.click(
      screen.getByRole('button', {
        name: 'Back to top',
      }),
    )

    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: 'auto',
    })
  })
})