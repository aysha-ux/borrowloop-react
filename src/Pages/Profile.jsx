
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'
import {
  FaUser,
  FaEnvelope,
  FaBoxOpen,
  FaCheckCircle,
  FaSignOutAlt,
  FaArrowRight
} from 'react-icons/fa'
import { getRequestsByBorrowerApi } from '../services/apiService'

function Profile() {
  const [user, setUser] = useState(null)
  const [requests, setRequests] = useState([])
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    alert('Logged out successfully!')
    navigate('/login')
  }

  useEffect(() => {
    const fetchProfile = async () => {
      const savedUser = JSON.parse(localStorage.getItem('loggedInUser'))

      if (!savedUser) {
        navigate('/login', { replace: true })
        return
      }

      setUser(savedUser)

      try {
        const response = await getRequestsByBorrowerApi(savedUser.email)
        setRequests(response.data)
      } catch (error) {
        console.log(error)
      }
    }

    fetchProfile()
  }, [navigate])

  if (!user) {
    return (
      <>
        <Header />
        <div className="flex min-h-[60vh] items-center justify-center bg-white">
          <p className="font-semibold text-[#26363A]">
            Please login first.
          </p>
        </div>
        <Footer />
      </>
    )
  }

  const approvedCount = requests.filter(
    r => r.status === 'Approved'
  ).length

  const returnedCount = requests.filter(
    r => r.status === 'Returned'
  ).length

  return (
    <>
      <Header />

      <div className="min-h-screen bg-white">

        {/* Profile Heading */}
        <section className="bg-[#FDF2EE] px-6 py-14 text-center">
          <p className="font-bold tracking-widest text-[#F85B4A]">
            YOUR BORROWLOOP SPACE
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-[#26363A] md:text-5xl">
            My <span className="text-[#F85B4A]">Profile</span>
          </h1>

          <p className="mt-4 text-[#26363A]/70">
            Your account and borrowing activity in one place.
          </p>
        </section>

        <section className="px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-5xl">

            {/* User Details */}
            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

              <div className="h-3 bg-[#8FD6D3]" />

              <div className="flex flex-col items-center gap-6 p-8 text-center md:flex-row md:p-10 md:text-left">

                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#DDF2EF]">
                  <FaUser className="text-4xl text-[#55BDB7]" />
                </div>

                <div className="flex-1">
                  <span className="rounded-full bg-[#F0F4C9] px-4 py-1.5 text-xs font-bold text-[#68751E]">
                    BorrowLoop Member
                  </span>

                  <h2 className="mt-4 text-3xl font-extrabold text-[#26363A]">
                    {user.name}
                  </h2>

                  <p className="mt-2 flex flex-wrap items-center justify-center gap-2 text-gray-500 md:justify-start">
                    <FaEnvelope className="text-[#55BDB7]" />
                    {user.email}
                  </p>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 rounded-full border border-[#F85B4A] px-6 py-3 font-bold text-[#F85B4A] transition hover:bg-[#F85B4A] hover:text-white"
                >
                  <FaSignOutAlt />
                  Logout
                </button>

              </div>
            </div>

            {/* Borrowing Statistics */}
            <div className="mt-10">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-[#26363A]">
                  Borrowing Activity
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  A quick look at your borrowing journey.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

                <div className="rounded-2xl border border-gray-200 bg-[#FDF2EE] p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white">
                    <FaBoxOpen className="text-xl text-[#F85B4A]" />
                  </div>

                  <p className="mt-5 text-3xl font-extrabold text-[#26363A]">
                    {requests.length}
                  </p>

                  <p className="mt-1 font-medium text-gray-500">
                    Total Requests
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-[#DDF2EF] p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white">
                    <FaCheckCircle className="text-xl text-[#55BDB7]" />
                  </div>

                  <p className="mt-5 text-3xl font-extrabold text-[#26363A]">
                    {approvedCount}
                  </p>

                  <p className="mt-1 font-medium text-gray-500">
                    Approved Requests
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-[#E2F2F8] p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white">
                    <FaBoxOpen className="text-xl text-[#28749A]" />
                  </div>

                  <p className="mt-5 text-3xl font-extrabold text-[#26363A]">
                    {returnedCount}
                  </p>

                  <p className="mt-1 font-medium text-gray-500">
                    Items Returned
                  </p>
                </div>

              </div>
            </div>

            {/* Quick Link */}
            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#26363A] p-7 md:flex-row md:items-center md:p-9">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Your borrowing requests
                </h3>
                <p className="mt-2 text-sm text-white/65">
                  Check the latest updates on your requested items.
                </p>
              </div>

              <button
                onClick={() => navigate('/my-requests')}
                className="flex shrink-0 items-center gap-2 rounded-full bg-[#D6E85A] px-6 py-3 font-bold text-[#26363A] transition hover:bg-[#c6d747]"
              >
                View Requests
                <FaArrowRight />
              </button>
            </div>

          </div>
        </section>
      </div>

      <Footer />
    </>
  )
}

export default Profile
