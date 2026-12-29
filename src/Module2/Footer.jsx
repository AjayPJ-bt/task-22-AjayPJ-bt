import { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

function Footer() {
  const { theme } = useContext(ThemeContext)

  return (
    <footer>
      <p>Footer - Current Theme: {theme}</p>
    </footer>
  )
}

export default Footer