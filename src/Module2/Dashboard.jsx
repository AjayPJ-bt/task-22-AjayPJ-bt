import { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

function Dashboard() {
  const { theme } = useContext(ThemeContext)

  return (
    <main>
      <h2>Dashboard - Current Theme: {theme}</h2>
    </main>
  )
}

export default Dashboard