
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'
import {
  FaBoxOpen,
  FaUser,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaUndo,
  FaInbox
} from 'react-icons/fa'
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

  const getStatusStyle = (status) => {
    if (status === 'Approved') return 'bg-[#DDF2EF] text-[#267D75]'
    if (status === 'Rejected') return 'bg-[#FCE5DF] text-[#D94B3D]'
    if (status === 'Returned') return 'bg-[#E2F2F8] text-[#28749A]'
    return 'bg-[#F0F4C9] text-[#68751E]'
  }

  const getStatusIcon = (status) => {
    if (status === 'Approved') return <FaCheckCircle />
    if (status === 'Rejected') return <FaTimesCircle />
    if (status === 'Returned') return <FaUndo />
    return <FaClock />
  }

  return (
    <>
      <Header />

      <div className="min-h-screen bg-white">

        {/* Page Heading */}
        <section className="bg-[#FDF2EE] px-6 py-14 text-center md:py-16">
          <p className="font-bold tracking-widest text-[#F85B4A]">
            YOUR BORROWING ACTIVITY
          </p>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#26363A] md:text-5xl">
            My Borrowing <span className="text-[#F85B4A]">Requests</span>
          </h1>

          <p className="mt-4 text-[#26363A]/70">
            Keep track of the items you've requested from the community.
          </p>
        </section>

        {/* Requests */}
        <section className="px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-4xl">

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#26363A]">
                Your Requests
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Check the latest status of your borrowing requests.
              </p>
            </div>

            {loading ? (
              <div className="py-20 text-center">
                <p className="font-semibold text-[#26363A]">
                  Loading requests...
                </p>
              </div>
            ) : requests.length === 0 ? (
              <div className="rounded-3xl border border-gray-200 bg-[#FAFCFB] px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DDF2EF]">
                  <FaInbox className="text-2xl text-[#55BDB7]" />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#26363A]">
                  No requests yet
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  You haven't sent any borrow requests yet. Explore items and find something useful!
                </p>

                <button
                  onClick={() => navigate('/browse')}
                  className="mt-6 rounded-full bg-[#F85B4A] px-6 py-3 font-bold text-white transition hover:bg-[#e94d3d]"
                >
                  Browse Items
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {requests.map((request) => (
                  <div
                    key={request.id}
                    className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md md:p-7"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">

                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#DDF2EF]">
                          <FaBoxOpen className="text-2xl text-[#55BDB7]" />
                        </div>

                        <div>
                          <h3 className="text-xl font-bold text-[#26363A]">
                            {request.itemName}
                          </h3>
                          <p className="mt-1 text-sm text-gray-500">
                            Borrow request
                          </p>
                        </div>
                      </div>

                      <span
                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle(request.status)}`}
                      >
                        {getStatusIcon(request.status)}
                        {request.status}
                      </span>
                    </div>

                    <div className="mt-6 rounded-xl bg-[#FAFCFB] p-4">
                      <p className="flex items-center gap-3 text-sm text-gray-600">
                        <FaUser className="text-[#55BDB7]" />
                        Owner:
                        <strong className="text-[#26363A]">
                          {request.owner}
                        </strong>
                      </p>
                    </div>

                    {request.status === 'Pending' && (
                      <p className="mt-5 text-sm font-medium text-[#8A761B]">
                        Your request is waiting for the owner's approval.
                      </p>
                    )}

                    {request.status === 'Approved' && (
                      <p className="mt-5 text-sm font-medium text-[#267D75]">
                        Great! Your request has been approved.
                      </p>
                    )}

                    {request.status === 'Rejected' && (
                      <p className="mt-5 text-sm font-medium text-[#D94B3D]">
                        Your request was not approved this time.
                      </p>
                    )}

                    {request.status === 'Returned' && (
                      <p className="mt-5 text-sm font-medium text-[#28749A]">
                        This item has been marked as returned. Thank you for sharing!
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

          </div>
        </section>
      </div>

      <Footer />
    </>
  )
}

export default MyRequests
