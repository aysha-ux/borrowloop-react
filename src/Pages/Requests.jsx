
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'
import {
  FaBoxOpen,
  FaUser,
  FaEnvelope,
  FaCheckCircle,
  FaTimesCircle,
  FaUndo,
  FaInbox
} from 'react-icons/fa'
import {
  getRequestsByOwnerApi,
  updateRequestApi,
  updateItemApi,
  addActivityApi,
  getAllRequestsApi
} from '../services/apiService'

function Requests() {
  const [requests, setRequests] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchRequests = async () => {
      const user = JSON.parse(localStorage.getItem('loggedInUser'))

      setCurrentUser(user)

      if (!user) {
        navigate('/login', { replace: true })
        return
      }

      try {
        const response = await getAllRequestsApi()

        const myRequests = response.data.filter(request =>
          request.ownerEmail === user.email ||
          (!request.ownerEmail && request.owner === user.name)
        )

        setRequests(myRequests)
      } catch (error) {
        console.log(error)
      }
    }

    fetchRequests()
  }, [navigate])

  const updateStatus = async (id, status) => {
    try {
      const request = requests.find(r => r.id === id)

      if (!request || !currentUser) return

      const response = await updateRequestApi(id, { status })

      if (status === 'Approved') {
        await updateItemApi(request.itemId, {
          availability: 'Not Available'
        })
      }

      if (status === 'Returned') {
        await updateItemApi(request.itemId, {
          availability: 'Available'
        })
      }

      setRequests(prevRequests =>
        prevRequests.map(r =>
          r.id === id ? response.data : r
        )
      )

      const messages = {
        Approved: {
          owner: `You approved ${request.borrowerName}'s request for ${request.itemName}`,
          borrower: `Your request for ${request.itemName} was approved by ${currentUser.name}`
        },
        Rejected: {
          owner: `You rejected ${request.borrowerName}'s request for ${request.itemName}`,
          borrower: `Your request for ${request.itemName} was rejected by ${currentUser.name}`
        },
        Returned: {
          owner: `You marked ${request.itemName} as returned`,
          borrower: `${request.itemName} has been marked as returned`
        }
      }

      const activityData = {
        action: status.toUpperCase(),
        itemName: request.itemName,
        actorName: currentUser.name,
        actorEmail: currentUser.email,
        requestId: request.id,
        createdAt: new Date().toISOString()
      }

      const activities = [
        {
          ...activityData,
          userEmail: currentUser.email,
          message: messages[status].owner
        }
      ]

      if (request.borrowerEmail) {
        activities.push({
          ...activityData,
          userEmail: request.borrowerEmail,
          message: messages[status].borrower
        })
      }

      try {
        await Promise.all(
          activities.map(activity => addActivityApi(activity))
        )
      } catch (activityError) {
        console.log('Activity could not be saved:', activityError)
      }

      alert(`Request ${status}!`)

    } catch (error) {
      console.log(error)
      alert('Something went wrong!')
    }
  }

  const pendingCount = requests.filter(r => r.status === 'Pending').length

  return (
    <>
      <Header />

      <div className="min-h-screen bg-white">

        {/* Page Heading */}
        <section className="bg-[#FDF2EE] px-6 py-14 text-center md:py-16">
          <p className="font-bold tracking-widest text-[#F85B4A]">
            YOUR COMMUNITY
          </p>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#26363A] md:text-5xl">
            Borrow <span className="text-[#F85B4A]">Requests</span>
          </h1>

          <p className="mt-4 text-[#26363A]/70">
            Manage the borrowing requests for your shared items.
          </p>
        </section>

        {/* Request List */}
        <section className="px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-4xl">

            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-[#26363A]">
                  Received Requests
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Review and manage requests from borrowers.
                </p>
              </div>

              <span className="rounded-full bg-[#F0F4C9] px-4 py-2 text-sm font-bold text-[#26363A]">
                {pendingCount} Pending
              </span>
            </div>

            {requests.length === 0 ? (
              <div className="rounded-3xl border border-gray-200 bg-[#FAFCFB] px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DDF2EF]">
                  <FaInbox className="text-2xl text-[#55BDB7]" />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#26363A]">
                  No requests yet
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  When someone requests one of your items, it will appear here.
                </p>

                <button
                  onClick={() => navigate('/browse')}
                  className="mt-6 rounded-full bg-[#26363A] px-6 py-3 font-bold text-white transition hover:bg-[#3b5156]"
                >
                  Explore Items
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {requests.map(request => (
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
                        className={`rounded-full px-4 py-2 text-xs font-bold ${
                          request.status === 'Approved'
                            ? 'bg-[#DDF2EF] text-[#267D75]'
                            : request.status === 'Returned'
                            ? 'bg-[#E2F2F8] text-[#28749A]'
                            : request.status === 'Rejected'
                            ? 'bg-[#FCE5DF] text-[#D94B3D]'
                            : 'bg-[#F0F4C9] text-[#68751E]'
                        }`}
                      >
                        {request.status}
                      </span>
                    </div>

                    <div className="mt-6 space-y-3 rounded-xl bg-[#FAFCFB] p-4">
                      <p className="flex items-center gap-3 text-sm text-gray-600">
                        <FaUser className="text-[#55BDB7]" />
                        <span>
                          Requested by:{' '}
                          <strong className="text-[#26363A]">
                            {request.borrowerName}
                          </strong>
                        </span>
                      </p>

                      <p className="flex items-center gap-3 break-all text-sm text-gray-600">
                        <FaEnvelope className="text-[#55BDB7]" />
                        {request.borrowerEmail}
                      </p>
                    </div>

                    {request.status === 'Pending' && (
                      <div className="mt-6 flex flex-wrap gap-3">
                        <button
                          onClick={() => updateStatus(request.id, 'Approved')}
                          className="flex items-center gap-2 rounded-full bg-[#D6E85A] px-6 py-3 font-bold text-[#26363A] transition hover:bg-[#c6d747]"
                        >
                          <FaCheckCircle />
                          Approve
                        </button>

                        <button
                          onClick={() => updateStatus(request.id, 'Rejected')}
                          className="flex items-center gap-2 rounded-full border border-[#F85B4A] px-6 py-3 font-bold text-[#F85B4A] transition hover:bg-[#FCE5DF]"
                        >
                          <FaTimesCircle />
                          Reject
                        </button>
                      </div>
                    )}

                    {request.status === 'Approved' && (
                      <button
                        onClick={() => updateStatus(request.id, 'Returned')}
                        className="mt-6 flex items-center gap-2 rounded-full bg-[#26363A] px-6 py-3 font-bold text-white transition hover:bg-[#3b5156]"
                      >
                        <FaUndo />
                        Mark as Returned
                      </button>
                    )}

                    {request.status === 'Returned' && (
                      <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#267D75]">
                        <FaCheckCircle />
                        Item successfully returned.
                      </p>
                    )}

                    {request.status === 'Rejected' && (
                      <p className="mt-5 text-sm font-medium text-[#D94B3D]">
                        This request was rejected.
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

export default Requests
