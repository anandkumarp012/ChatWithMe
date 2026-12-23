import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { AuthContext } from '../../context/authContextStore'

const inputClass = 'p-2 w-full border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500'

const SignUp = () => {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const { login } = useContext(AuthContext)

  const handleSubmit = (e) => {
    e.preventDefault()
    login('signup', { fullName: fullName.trim(), email: email.trim(), password })
  }

  return (
    <div className='min-h-screen flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl p-4'>
      <img src='/logo.png' alt='BlinkTalk' className='w-[min(30vw,250px)] rounded-md' />

      <form onSubmit={handleSubmit} className='w-full max-w-sm border-2 border-gray-500 bg-white/8 text-white p-6 flex flex-col gap-5 rounded-lg shadow-lg'>
        <h2 className='font-medium text-2xl'>Sign up</h2>

        <input type='text' autoComplete='name' placeholder='Full name' className={inputClass}
          value={fullName} onChange={(e) => setFullName(e.target.value)} required />

        <input type='email' autoComplete='email' placeholder='Email address' className={inputClass}
          value={email} onChange={(e) => setEmail(e.target.value)} required />

        <div className='relative'>
          <input type={showPassword ? 'text' : 'password'} autoComplete='new-password' placeholder='Password (at least 6 characters)' minLength={6} className={`${inputClass} pr-10`}
            value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type='button' aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword(!showPassword)} className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400'>
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <label className='flex items-center gap-2 text-sm text-gray-400'>
          <input type='checkbox' required />
          I agree to the terms of use and privacy policy.
        </label>

        <button type='submit' className='py-3 bg-linear-to-r from-purple-400 to-violet-600 rounded-md cursor-pointer hover:opacity-90'>
          Create account
        </button>

        <p className='text-sm text-gray-400 text-center'>
          Already have an account? <Link to='/login' className='text-violet-400 underline'>Login</Link>
        </p>
      </form>
    </div>
  )
}

export default SignUp