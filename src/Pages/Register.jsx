
import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  getUserByEmailApi,
  registerUserApi
} from '../services/apiService'

function Register() {
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    const newUser = Object.fromEntries(formData.entries())

    try {
      const response = await getUserByEmailApi(
        newUser.email.trim().toLowerCase()
      )

      if (response.data.length > 0) {
        alert('This email is already registered!')
        return
      }

      await registerUserApi(newUser)

      alert('Registration successful!')
      navigate('/login')
    } catch (error) {
      console.log(error)
      alert('Registration failed!')
    }
  }

  return (
    <div className="min-h-screen bg-[#1B1025] px-5 py-16 text-white">
      <div className="mx-auto max-w-md rounded-2xl bg-[#25202D] p-8">
        <h1 className="text-center text-3xl font-bold">
          Create Account
        </h1>

        <form onSubmit={handleRegister} className="mt-8 space-y-5">
          <input
            name="name"
            placeholder="Full Name"
            required
            className="w-full rounded-lg bg-[#352441] p-4 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            className="w-full rounded-lg bg-[#352441] p-4 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            className="w-full rounded-lg bg-[#352441] p-4 outline-none"
          />

          <button
            type="submit"
            className="w-full rounded-full bg-[#B7FF45] py-3 font-bold text-[#1B1025] transition hover:scale-105"
          >
            Register
          </button>

          <p className="mt-6 text-center text-gray-400">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#B7FF45] hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Register
