import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { applyTheme, saveTheme } from '../theme.js'

// Switches between light and dark mode.
function ThemeToggle() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  function handleToggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
    saveTheme(next)
  }

  const label = theme === 'dark' ? 'Φωτεινό θέμα' : 'Σκοτεινό θέμα'
  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
    >
      {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  )
}

export default ThemeToggle
