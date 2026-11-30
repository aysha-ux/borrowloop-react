
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'
import { getRequestsByBorrowerApi } from '../services/apiService'

function MyRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchRequests = async () => {
      const user = JSON.parse(localStorage.getItem('loggedInUser'))

      if (!user) {
        navigate('/login', { replace: true })
        return
      }

      try {
        const response = await getRequestsByBorrowerApi(user.email)
        setRequests(response.data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchRequests()
  }, [navigate])

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#1B1025] px-5 py-16 text-white">
        <h1 className="mb-10 text-center text-4xl font-bold">
          My Borrowing <span className="text-[#B7FF45]">Requests</span>
        </h1>

        {loading ? (
          <p className="text-center">Loading requests...</p>
        ) : requests.length === 0 ? (
          <p className="text-center text-gray-400">
            You haven't sent any borrow requests yet.
          </p>
        ) : (
          <div className="mx-auto max-w-3xl space-y-5">
            {requests.map((request) => (
              <div key={request.id} className="rounded-2xl bg-[#25202D] p-6">
                <h2 className="text-xl font-bold">{request.itemName}</h2>

                <p className="mt-2 text-gray-400">
                  Owner: {request.owner}
                </p>

                <p className="mt-3">
                  Status:{' '}
                  <span className={
                    request.status === 'Rejected'
                      ? 'text-red-400'
                      : request.status === 'Pending'
                      ? 'text-yellow-400'
                      : 'text-[#B7FF45]'
                  }>
                    {request.status}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}

export default MyRequests
