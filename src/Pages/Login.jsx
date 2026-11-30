
import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getUserByEmailApi } from '../services/apiService'

function Login() {
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    const userData = Object.fromEntries(formData.entries())

    const email = userData.email.trim().toLowerCase()

    try {
      const response = await getUserByEmailApi(email)

      if (
        response.data.length > 0 &&
        response.data[0].password === userData.password
      ) {
        localStorage.setItem(
          'loggedInUser',
          JSON.stringify(response.data[0])
        )

        alert('Login successful!')
        navigate('/browse')
      } else {
        alert('Invalid email or password!')
      }
    } catch (error) {
      console.log(error)
      alert('Login failed!')
    }
  }

  return (
    <div className="min-h-screen bg-[#1B1025] px-5 py-16 text-white">
      <div className="mx-auto max-w-md rounded-2xl bg-[#25202D] p-8">
        <h1 className="text-center text-3xl font-bold">Welcome Back</h1>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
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
            Login
          </button>

          <p className="mt-6 text-center text-gray-400">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-[#B7FF45] hover:underline"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
