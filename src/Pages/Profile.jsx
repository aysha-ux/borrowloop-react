
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'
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
        <h2 className="mt-20 text-center text-white">
          Please login first.
        </h2>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#1B1025] px-5 py-16 text-white">
        <div className="mx-auto max-w-2xl rounded-2xl bg-[#25202D] p-8">
          <div className="text-center">
            <div className="text-7xl">👤</div>

            <h1 className="mt-4 text-3xl font-bold">{user.name}</h1>

            <p className="mt-2 text-gray-400">{user.email}</p>

            <button
              onClick={handleLogout}
              className="mt-6 rounded-full border border-red-500 px-6 py-3 text-red-400 transition hover:bg-red-500 hover:text-white"
            >
              Logout
            </button>

            <p className="mt-3 text-[#B7FF45]">BorrowLoop Member</p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <h2 className="mb-5 text-2xl font-bold">
              Borrowing Activity
            </h2>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="rounded-xl bg-[#352441] p-5">
                <p className="text-3xl font-bold text-[#B7FF45]">
                  {requests.length}
                </p>
                <p className="mt-2 text-gray-400">Total Requests</p>
              </div>

              <div className="rounded-xl bg-[#352441] p-5">
                <p className="text-3xl font-bold text-[#B7FF45]">
                  {requests.filter((r) => r.status === 'Approved').length}
                </p>
                <p className="mt-2 text-gray-400">Approved</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Profile
