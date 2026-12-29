import { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <header>
      <h1>Header - Current Theme: {theme}</h1>
      <button onClick={toggleTheme}>Change Theme</button>
    </header>
  )
}

export default Header