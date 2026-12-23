import React, { useContext, useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Profile from './pages/Profile'
import { Toaster } from 'react-hot-toast'
import { AuthContext } from '../context/authContextStore'

const supportedThemes = ['white', 'cream', 'ash']

const App = () => {
  const { authUser } = useContext(AuthContext)
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('blinktalk-theme')
    return supportedThemes.includes(savedTheme) ? savedTheme : 'cream'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('blinktalk-theme', theme)
  }, [theme])

  return (
    <div data-theme={theme} className="min-h-screen overflow-hidden bg-[var(--app-background)] text-[var(--text-color)]">
      <Toaster />
      <Routes>
        <Route path='/' element={authUser? <Home />: <Navigate to="/login"/>} />
        <Route path='/login' element={!authUser ? <Login /> : <Navigate to="/"/>} />
        <Route path='/signup' element={!authUser ? <SignUp /> : <Navigate to="/"/>} />
        <Route path='/profile' element={authUser ? <Profile theme={theme} onThemeChange={setTheme} /> : <Navigate to="/login"/>} />
      </Routes>
    </div>
  )
}

export default App