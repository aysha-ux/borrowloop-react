
import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  FaEnvelope,
  FaLock,
  FaArrowRight
} from 'react-icons/fa'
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

  const inputStyle = "w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-[#26363A] outline-none transition placeholder:text-gray-400 focus:border-[#8FD6D3] focus:ring-2 focus:ring-[#8FD6D3]/30"

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FDF2EE] px-5 py-12">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* Left Side */}
        <div className="flex flex-col justify-between bg-[#26363A] p-8 text-white md:p-12">

          <Link to="/" className="text-3xl font-extrabold tracking-tight">
            Borrow<span className="text-[#F85B4A]">Loop.</span>
          </Link>

          <div className="my-12">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D6E85A] text-3xl text-[#26363A]">
              ♻
            </div>

            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Welcome
              <br />
              <span className="text-[#D6E85A]">Back!</span>
            </h1>

            <p className="mt-5 max-w-sm leading-7 text-white/70">
              Your next useful find is just a few clicks away. Log in and continue sharing.
            </p>
          </div>

          <p className="text-sm text-white/50">
            Borrow More. Buy Less. Share More.
          </p>
        </div>

        {/* Right Side */}
        <div className="flex flex-col justify-center p-8 md:p-12">

          <div className="mb-8">
            <p className="text-sm font-bold tracking-widest text-[#F85B4A]">
              GOOD TO SEE YOU
            </p>

            <h2 className="mt-2 text-3xl font-extrabold text-[#26363A]">
              Welcome Back
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Enter your details to access your account.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-bold text-[#26363A]">
                Email Address
              </label>

              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[#55BDB7]" />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  className={inputStyle}
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-[#26363A]">
                Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#55BDB7]" />

                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  required
                  className={inputStyle}
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F85B4A] py-4 font-bold text-white transition hover:bg-[#e94d3d]"
            >
              Login
              <FaArrowRight />
            </button>

            <p className="pt-3 text-center text-sm text-gray-500">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="font-bold text-[#F85B4A] hover:underline"
              >
                Create Account
              </Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
