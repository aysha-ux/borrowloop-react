
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  FaArrowLeft,
  FaArrowRight,
  FaUser,
  FaEnvelope,
  FaTag,
  FaPaperPlane,
  FaCheckCircle
} from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import {
  getItemByIdApi,
  getRequestsByBorrowerApi,
  addRequestApi,
  addActivityApi
} from '../services/apiService'

function ItemDetails() {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await getItemByIdApi(id)
        setItem(response.data)
      } catch (error) {
        console.log(error)
      }
    }

    fetchItem()
  }, [id])

  if (!item) {
    return (
      <>
        <Header />
        <div className="flex min-h-[60vh] items-center justify-center bg-white">
          <p className="font-semibold text-[#26363A]">Loading item...</p>
        </div>
        <Footer />
      </>
    )
  }

  const handleRequest = async (e) => {
    e.preventDefault()

    try {
      const response = await getRequestsByBorrowerApi(loggedInUser.email)

      const existingRequest = response.data.find(
        request =>
          String(request.itemId) === String(item.id) &&
          (request.status === 'Pending' || request.status === 'Approved')
      )

      if (existingRequest) {
        alert('You already have an active request for this item!')
        return
      }

      const requestResponse = await addRequestApi({
        itemId: item.id,
        itemName: item.name,
        owner: item.owner,
        ownerEmail: item.ownerEmail,
        borrowerName: loggedInUser.name,
        borrowerEmail: loggedInUser.email,
        status: 'Pending'
      })

      // Save activity for Dashboard
      const activityData = {
        action: 'REQUEST',
        itemName: item.name,
        actorName: loggedInUser.name,
        actorEmail: loggedInUser.email,
        requestId: requestResponse.data.id,
        createdAt: new Date().toISOString()
      }

      const activities = [
        {
          ...activityData,
          userEmail: loggedInUser.email,
          message: `You requested to borrow ${item.name}`
        }
      ]

      // Save activity for item owner
      if (item.ownerEmail) {
        activities.push({
          ...activityData,
          userEmail: item.ownerEmail,
          message: `${loggedInUser.name} requested to borrow ${item.name}`
        })
      }

      try {
        await Promise.all(
          activities.map(activity => addActivityApi(activity))
        )
      } catch (activityError) {
        console.log('Activity could not be saved:', activityError)
      }

      alert('Borrow request sent!')
    } catch (error) {
      console.log(error)
      alert('Request failed!')
    }
  }

  const isAvailable = item.availability === 'Available'

  return (
    <>
      <Header />

      <div className="min-h-screen bg-white">

        {/* Top Section */}
        <section className="bg-[#FDF2EE] px-6 py-10 md:px-12">
          <div className="mx-auto max-w-6xl">
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#26363A] transition hover:text-[#F85B4A]"
            >
              <FaArrowLeft /> Back to Browse
            </Link>

            <div className="mt-8">
              <p className="font-bold tracking-widest text-[#F85B4A]">
                ITEM DETAILS
              </p>

              <h1 className="mt-2 text-3xl font-extrabold text-[#26363A] md:text-4xl">
                Discover Something Useful.
              </h1>
            </div>
          </div>
        </section>

        {/* Item Details */}
        <section className="px-6 py-12 md:px-12 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">

            {/* Item Display */}
            <div className="overflow-hidden rounded-3xl border border-orange-400">
              <div className="flex min-h-[350px] items-center justify-center bg-[#DDF2EF] md:min-h-[430px]">
                <span className="text-9xl transition-transform duration-300 hover:scale-110">
                  {item.icon || '📦'}
                </span>
              </div>

              <div className="flex items-center justify-between bg-white p-5 border border-orange-200">
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="mt-1 flex items-center gap-2 font-bold text-[#26363A]">
                    <FaTag className="text-[#55BDB7]" />
                    {item.category}
                  </p>
                </div>

                <span
                  className={`rounded-full px-4 py-2 text-sm font-bold ${
                    isAvailable
                      ? 'bg-green-100 text-green-700'
                      : item.availability === 'Returned'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-red-100 text-red-600'
                  }`}
                >
                  {item.availability || 'Not specified'}
                </span>
              </div>
            </div>

            {/* Item Information */}
            <div className="flex flex-col justify-center">

              <p className="text-sm font-bold uppercase tracking-widest text-[#55BDB7]">
                Shared with the community
              </p>

              <h2 className="mt-3 text-4xl font-extrabold text-[#26363A]">
                {item.name}
              </h2>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FDF2EE] text-[#F85B4A]">
                  <FaUser />
                </div>

                <div>
                  <p className="text-xs text-gray-500">Shared by</p>
                  <p className="font-bold text-[#26363A]">{item.owner}</p>
                </div>
              </div>

              <div className="mt-8 border-t border-gray-100 pt-6">
                <h3 className="text-lg font-bold text-[#26363A]">
                  About this item
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {item.description || 'No description provided.'}
                </p>
              </div>

              <div className="mt-8 rounded-2xl bg-[#F0FAF9] p-5">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-xl text-[#55BDB7]" />
                  <p className="font-semibold text-[#26363A]">
                    Borrowing made simple
                  </p>
                </div>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Send a request to the owner and wait for their approval.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Borrow Request Section */}
        <section className="bg-[#FDF2EE] px-6 py-12 md:px-12">
          <div className="mx-auto max-w-3xl">

            {!loggedInUser ? (
              <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                <h2 className="text-2xl font-bold text-[#26363A]">
                  Interested in borrowing?
                </h2>

                <p className="mt-3 text-gray-500">
                  Please login to send a borrow request.
                </p>

                <Link
                  to="/login"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F85B4A] px-8 py-3 font-bold text-white transition hover:bg-[#e94d3d]"
                >
                  Login to Continue <FaArrowRight />
                </Link>
              </div>
            ) : item.availability !== 'Available' ? (
              <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                <h2 className="text-2xl font-bold text-[#26363A]">
                  Currently Unavailable
                </h2>

                <p className="mt-3 text-gray-500">
                  This item is currently unavailable for borrowing.
                </p>
              </div>
            ) : loggedInUser.email === item.ownerEmail ? (
              <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                <h2 className="text-2xl font-bold text-[#26363A]">
                  This is Your Item
                </h2>

                <p className="mt-3 text-gray-500">
                  You cannot borrow your own item.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleRequest}
                className="rounded-2xl bg-white p-7 shadow-sm md:p-9"
              >
                <div className="text-center">
                  <p className="font-bold tracking-widest text-[#F85B4A]">
                    READY TO BORROW?
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold text-[#26363A]">
                    Send a Borrow Request
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    Your details will be shared with the item owner.
                  </p>
                </div>

                <div className="mt-7 space-y-4">

                  <div className="flex items-center gap-4 rounded-xl bg-[#F7F9F8] p-4">
                    <FaUser className="text-[#55BDB7]" />

                    <div>
                      <p className="text-xs text-gray-500">Your Name</p>
                      <p className="font-semibold text-[#26363A]">
                        {loggedInUser.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 rounded-xl bg-[#F7F9F8] p-4">
                    <FaEnvelope className="text-[#55BDB7]" />

                    <div>
                      <p className="text-xs text-gray-500">Your Email</p>
                      <p className="font-semibold text-[#26363A]">
                        {loggedInUser.email}
                      </p>
                    </div>
                  </div>

                </div>

                <button
                  type="submit"
                  className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#F85B4A] py-3.5 font-bold text-white transition hover:bg-[#e94d3d]"
                >
                  <FaPaperPlane /> Send Borrow Request
                </button>

              </form>
            )}

          </div>
        </section>

      </div>

      <Footer />
    </>
  )
}

export default ItemDetails
