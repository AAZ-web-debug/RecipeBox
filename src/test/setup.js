import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

beforeEach(() => {
  localStorage.clear()

  document.documentElement.dataset.theme = 'light'

  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  )

  vi.stubGlobal('scrollTo', vi.fn())
})

afterEach(() => {
  cleanup()

  localStorage.clear()

  delete document.documentElement.dataset.theme

  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})