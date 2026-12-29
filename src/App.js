// import React from 'react'
// import Student from './Components/Student'

// function App() {
//   return (
//     <div>
//       <Student Name="Ajay" Department="CSE" CGPA="8.01"/>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import Employees from './Components/Employees'

// function App() {
//   return (
//     <div>
//       <Employees/>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import CourseDashboard from './Components/CourseDashboard'

// function App() {
//   return (
//     <div>
//       <CourseDashboard/>
//     </div>
//   )
// }

// export default App

// import './App.css'
// import CourseDashboard from './Components/CourseDashboard'

// function App() {
//   return (
//     <div className="App">
//       <CourseDashboard />
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import CounterApplication from './Components/CounterApplication'
// import './App.css'

// function App() {
//   return (
//     <div className='App'>
//       <CounterApplication/>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import './App.css'
// import UserRegistration from './Components/UserRegistration'

// function App() {
//   return (
//     <div className='App'>
//       <UserRegistration />
//     </div>
//   )
// }

// export default App

import { useContext } from 'react'
import './App.css'
import { ThemeContext, ThemeProvider } from './Module2/ThemeContext'
import Header from './Module2/Header'
import Dashboard from './Module2/Dashboard'
import Footer from './Module2/Footer'

function Page() {
  const { theme } = useContext(ThemeContext)

  return (
    <div className={`App ${theme}`}>
      <Header />
      <Dashboard />
      <Footer />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <Page />
    </ThemeProvider>
  )
}

export default App