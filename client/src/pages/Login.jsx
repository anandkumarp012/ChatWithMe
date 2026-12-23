import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { AuthContext } from '../../context/authContextStore'

const inputClass = 'p-2 w-full border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const { login } = useContext(AuthContext)

  const handleSubmit = (e) => {
    e.preventDefault()
    login('login', { email: email.trim(), password })
  }

  return (
    <div className='min-h-screen flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl p-4'>
      <img src='/logo.png' alt='BlinkTalk' className='w-[min(30vw,250px)] rounded-md' />

      <form onSubmit={handleSubmit} className='w-full max-w-sm border-2 border-gray-500 bg-white/8 text-white p-6 flex flex-col gap-5 rounded-lg shadow-lg'>
        <h2 className='font-medium text-2xl'>Login</h2>

        <input type='email' autoComplete='email' placeholder='Email address' className={inputClass}
          value={email} onChange={(e) => setEmail(e.target.value)} required />

        <div className='relative'>
          <input type={showPassword ? 'text' : 'password'} autoComplete='current-password' placeholder='Password' className={`${inputClass} pr-10`}
            value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type='button' aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword(!showPassword)} className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400'>
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <button type='submit' className='py-3 bg-linear-to-r from-purple-400 to-violet-600 rounded-md cursor-pointer hover:opacity-90'>
          Login
        </button>

        <p className='text-sm text-gray-400 text-center'>
          New here? <Link to='/signup' className='text-violet-400 underline'>Create an account</Link>
        </p>
      </form>
    </div>
  )
}

export default Login