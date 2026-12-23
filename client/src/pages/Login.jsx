import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { AuthContext } from '../../context/authContextStore'

const inputClass = 'p-2 w-full border border-[var(--input-border)] bg-[var(--surface)] text-[var(--text-color)] rounded-md placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]'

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
    <div className='min-h-screen flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col p-4'>
      <p className='brand-title text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--text-color)] text-center'>Chat with me</p>

      <form onSubmit={handleSubmit} className='w-full max-w-sm border border-[var(--border-color)] bg-[var(--surface)] text-[var(--text-color)] p-6 flex flex-col gap-5 rounded-2xl shadow-lg shadow-[#796349]/10'>
        <h2 className='font-medium text-2xl'>Login</h2>

        <input type='email' autoComplete='email' placeholder='Email address' className={inputClass}
          value={email} onChange={(e) => setEmail(e.target.value)} required />

        <div className='relative'>
          <input type={showPassword ? 'text' : 'password'} autoComplete='current-password' placeholder='Password' className={`${inputClass} pr-10`}
            value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type='button' aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword(!showPassword)} className='absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]'>
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <button type='submit' className='py-3 bg-[var(--accent-color)] text-[var(--accent-foreground)] rounded-md cursor-pointer hover:bg-[var(--accent-hover)]'>
          Login
        </button>

        <p className='text-sm text-[var(--text-muted)] text-center'>
          New here? <Link to='/signup' className='text-[var(--accent-color)] underline'>Create an account</Link>
        </p>
      </form>
    </div>
  )
}

export default Login