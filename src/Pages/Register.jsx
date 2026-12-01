
import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaArrowRight
} from 'react-icons/fa'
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

    newUser.name = newUser.name.trim()
    newUser.email = newUser.email.trim().toLowerCase()

    try {
      const response = await getUserByEmailApi(newUser.email)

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
              Borrow More.
              <br />
              <span className="text-[#D6E85A]">Buy Less.</span>
            </h1>

            <p className="mt-5 max-w-sm leading-7 text-white/70">
              Join a community that believes useful things are better when shared.
            </p>
          </div>

          <p className="text-sm text-white/50">
            Made for a sharing community.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-8 md:p-12">

          <div className="mb-8">
            <p className="text-sm font-bold tracking-widest text-[#F85B4A]">
              GET STARTED
            </p>

            <h2 className="mt-2 text-3xl font-extrabold text-[#26363A]">
              Create Account
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Create your account and start sharing.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-bold text-[#26363A]">
                Full Name
              </label>

              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#55BDB7]" />
                <input
                  name="name"
                  placeholder="Enter your full name"
                  required
                  className={inputStyle}
                />
              </div>
            </div>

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
                  placeholder="Create a password"
                  required
                  minLength="6"
                  className={inputStyle}
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F85B4A] py-4 font-bold text-white transition hover:bg-[#e94d3d]"
            >
              Create Account
              <FaArrowRight />
            </button>

            <p className="pt-3 text-center text-sm text-gray-500">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-bold text-[#F85B4A] hover:underline"
              >
                Login
              </Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Register
