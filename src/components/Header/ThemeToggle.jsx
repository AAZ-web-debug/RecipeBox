import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

const THEME_STORAGE_KEY = 'recipebox-theme'

function ThemeToggle() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'dark'
      ? 'dark'
      : 'light',
  )

  const isDark = theme === 'dark'

  useEffect(() => {
    document.documentElement.dataset.theme = theme

    const themeColor = document.querySelector(
      'meta[name="theme-color"]',
    )

    if (themeColor) {
      themeColor.setAttribute(
        'content',
        theme === 'dark' ? '#151B18' : '#FAF9F6',
      )
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Theme switching remains available if storage is blocked.
    }
  }, [theme])

  function handleThemeToggle() {
    setTheme((currentTheme) =>
      currentTheme === 'light' ? 'dark' : 'light',
    )
  }

  const label = isDark
    ? 'Switch to light mode'
    : 'Switch to dark mode'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleThemeToggle}
      aria-label={label}
      title={label}
    >
      <span className="theme-toggle__icons" aria-hidden="true">
        <Moon
          className="theme-toggle__icon theme-toggle__moon"
          size={23}
          strokeWidth={1.6}
        />

        <Sun
          className="theme-toggle__icon theme-toggle__sun"
          size={23}
          strokeWidth={1.6}
        />
      </span>
    </button>
  )
}

export default ThemeToggle