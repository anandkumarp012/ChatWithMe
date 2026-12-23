import React, { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Profile from './pages/Profile'
import { Toaster } from 'react-hot-toast'
import { AuthContext } from '../context/authContextStore'

const App = () => {
const { authUser } = useContext(AuthContext)

  return (
    <div className="min-h-screen overflow-hidden bg-[#f6f0e4] text-[#443b32]">
      <Toaster />
      <Routes>
        <Route path='/' element={authUser? <Home />: <Navigate to="/login"/>} />
        <Route path='/login' element={!authUser ? <Login /> : <Navigate to="/"/>} />
        <Route path='/signup' element={!authUser ? <SignUp /> : <Navigate to="/"/>} />
        <Route path='/profile' element={authUser ? <Profile /> : <Navigate to="/login"/>} />
      </Routes>
    </div>
  )
}

export default App