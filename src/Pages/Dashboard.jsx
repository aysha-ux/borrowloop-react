
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import {
  FaBoxOpen,
  FaHandshake,
  FaInbox,
  FaPaperPlane,
  FaSearch,
  FaPlus,
  FaClipboardList,
  FaUser,
  FaCheckCircle,
  FaTimesCircle,
  FaUndo,
  FaArrowRight
} from 'react-icons/fa'
import {
  getAllItemsApi,
  getAllRequestsApi,
  getRequestsByBorrowerApi,
  getActivitiesByUserApi
} from '../services/apiService'

function Dashboard() {
  const [user] = useState(
    JSON.parse(localStorage.getItem('loggedInUser'))
  )

  const [stats, setStats] = useState({
    uploaded: 0,
    borrowed: 0,
    received: 0,
    sent: 0
  })

  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const loadDashboard = async () => {
      if (!user) {
        navigate('/login', { replace: true })
        return
      }

      try {
        const [
          itemsResponse,
          requestsResponse,
          borrowerResponse,
          activitiesResponse
        ] = await Promise.all([
          getAllItemsApi(),
          getAllRequestsApi(),
          getRequestsByBorrowerApi(user.email),
          getActivitiesByUserApi(user.email)
        ])

        const items = itemsResponse.data
        const allRequests = requestsResponse.data
        const myRequests = borrowerResponse.data

        const myItems = items.filter(item =>
          item.ownerEmail === user.email ||
          (!item.ownerEmail && item.owner === user.name)
        )

        const receivedRequests = allRequests.filter(request =>
          request.ownerEmail === user.email ||
          (!request.ownerEmail && request.owner === user.name)
        )

        const borrowedItems = myRequests.filter(
          request => request.status === 'Approved'
        )

        setStats({
          uploaded: myItems.length,
          borrowed: borrowedItems.length,
          received: receivedRequests.length,
          sent: myRequests.length
        })

        const sortedActivities = [...activitiesResponse.data].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )

        setActivities(sortedActivities)

      } catch (error) {
        console.error(error)
        setError('Unable to load dashboard. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [user, navigate])

  const statCards = [
    {
      title: 'My Uploaded Items',
      count: stats.uploaded,
      icon: <FaBoxOpen />,
      description: 'Items shared by you',
      background: 'bg-[#DDF2EF]',
      iconColor: 'text-[#55BDB7]'
    },
    {
      title: 'Currently Borrowed',
      count: stats.borrowed,
      icon: <FaHandshake />,
      description: 'Approved borrowing requests',
      background: 'bg-[#F0F4C9]',
      iconColor: 'text-[#87952C]'
    },
    {
      title: 'Requests Received',
      count: stats.received,
      icon: <FaInbox />,
      description: 'Requests for your items',
      background: 'bg-[#FCE5DF]',
      iconColor: 'text-[#F85B4A]'
    },
    {
      title: 'Requests Sent',
      count: stats.sent,
      icon: <FaPaperPlane />,
      description: 'Requests you have made',
      background: 'bg-[#E2F2F8]',
      iconColor: 'text-[#28749A]'
    }
  ]

  const quickLinks = [
    { title: 'Browse Items', icon: <FaSearch />, path: '/browse' },
    { title: 'Upload Item', icon: <FaPlus />, path: '/upload' },
    { title: 'Requests', icon: <FaInbox />, path: '/requests' },
    { title: 'My Requests', icon: <FaPaperPlane />, path: '/my-requests' },
    { title: 'My Items', icon: <FaBoxOpen />, path: '/my-items' }
  ]

  const activityIcons = {
    UPLOAD: <FaBoxOpen />,
    REQUEST: <FaInbox />,
    APPROVED: <FaCheckCircle />,
    REJECTED: <FaTimesCircle />,
    RETURNED: <FaUndo />
  }

  return (
    <div className="min-h-screen bg-white text-[#26363A]">
      <Header />

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">

        {/* Welcome Section */}
        <section className="relative overflow-hidden rounded-3xl bg-[#FDF2EE] px-7 py-10 md:px-12 md:py-14">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-widest text-[#F85B4A]">
              YOUR BORROWLOOP DASHBOARD
            </p>

            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
              Welcome back,
              <br />
              <span className="text-[#F85B4A]">
                {user?.name}!
              </span>
            </h1>

            <p className="mt-4 max-w-lg leading-7 text-[#26363A]/70">
              Here's what's happening in your BorrowLoop community. Keep sharing, borrowing and making a difference.
            </p>

            <Link
              to="/browse"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#26363A] px-6 py-3 font-bold text-white transition hover:bg-[#3b5156]"
            >
              Explore Items
              <FaArrowRight />
            </Link>
          </div>

          <div className="pointer-events-none absolute -bottom-16 -right-10 hidden h-64 w-64 rounded-full border-[35px] border-[#F85B4A]/10 md:block" />
          <div className="pointer-events-none absolute right-28 top-10 hidden h-20 w-20 rounded-full bg-[#D6E85A]/40 md:block" />
        </section>

        {/* Quick Actions */}
        <section className="mt-14">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold">
              Quick Actions
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Everything you need, just one click away.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {quickLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className="group rounded-2xl border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#8FD6D3] hover:shadow-md"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D6E85A] text-xl text-[#26363A] ">
                  {link.icon}
                </span>

                <span className="font-bold text-[#26363A]">
                  {link.title}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Statistics */}
        <section className="mt-14">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold">
              Your Overview
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              A snapshot of your BorrowLoop activity.
            </p>
          </div>

          {loading ? (
            <p className="py-10 text-center font-semibold text-[#55BDB7]">
              Loading dashboard...
            </p>
          ) : error ? (
            <p className="py-10 text-center text-[#F85B4A]">
              {error}
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {statCards.map(card => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${card.background} ${card.iconColor}`}>
                      {card.icon}
                    </span>

                    <span className="text-3xl font-extrabold text-[#26363A]">
                      {card.count}
                    </span>
                  </div>

                  <h3 className="mt-5 font-bold">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recent Activity */}
        <section className="mt-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold">
                Recent Activity
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Your latest updates and interactions.
              </p>
            </div>

            <span className="rounded-full bg-[#F0F4C9] px-4 py-2 text-xs font-bold text-[#68751E]">
              Latest updates
            </span>
          </div>

          {loading ? (
            <p className="py-10 text-center font-semibold text-[#55BDB7]">
              Loading activities...
            </p>
          ) : error ? (
            <p className="py-10 text-center text-[#F85B4A]">
              {error}
            </p>
          ) : activities.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-[#FAFCFB] p-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DDF2EF] text-2xl text-[#55BDB7]">
                <FaClipboardList />
              </div>

              <h3 className="mt-4 font-bold">
                No recent activity yet
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Your BorrowLoop activities will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {activities.slice(0, 10).map(activity => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition hover:shadow-sm"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DDF2EF] text-lg text-[#55BDB7]">
                    {activityIcons[activity.action] || <FaUser />}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#26363A]">
                      {activity.message}
                    </p>

                    <p className="mt-2 text-xs text-gray-400">
                      {new Date(activity.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>

      <Footer />
    </div>
  )
}

export default Dashboard
