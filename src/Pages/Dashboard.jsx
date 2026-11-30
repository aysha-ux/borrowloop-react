
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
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

  useEffect(() => {
    const loadDashboard = async () => {
      if (!user) {
        window.location.href = '/login'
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
  }, [user])

  const statCards = [
    {
      title: 'My Uploaded Items',
      count: stats.uploaded,
      icon: '📦',
      description: 'Items shared by you'
    },
    {
      title: 'Currently Borrowed',
      count: stats.borrowed,
      icon: '🤝',
      description: 'Approved borrowing requests'
    },
    {
      title: 'Requests Received',
      count: stats.received,
      icon: '📩',
      description: 'Requests for your items'
    },
    {
      title: 'Requests Sent',
      count: stats.sent,
      icon: '📤',
      description: 'Requests you have made'
    }
  ]

  const quickLinks = [
    { title: 'Browse Items', icon: '🔍', path: '/browse' },
    { title: 'Upload Item', icon: '➕', path: '/upload' },
    { title: 'Requests', icon: '📩', path: '/requests' },
    { title: 'My Requests', icon: '📤', path: '/my-requests' },
    { title: 'My Items', icon: '📦', path: '/my-items' }
  ]

  const activityIcons = {
    UPLOAD: '📦',
    REQUEST: '📩',
    APPROVED: '✅',
    REJECTED: '❌',
    RETURNED: '🤝'
  }

  return (
    <div className="min-h-screen bg-[#1B1025] text-white">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-12 md:px-10">

        {/* Welcome Section */}
        <div className="mb-10 rounded-2xl bg-[#25202D] p-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B7FF45]">
            Welcome Back 👋
          </p>

          <h1 className="text-3xl font-extrabold md:text-4xl">
            Hello, {user?.name}!
          </h1>

          <p className="mt-3 text-gray-400">
            Here's what's happening in your BorrowLoop community.
          </p>
        </div>

        {/* Quick Actions */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">
            Quick Actions
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {quickLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className="rounded-2xl border border-white/10 bg-[#25202D] p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-[#B7FF45] hover:text-[#B7FF45]"
              >
                <span className="mb-3 block text-3xl">
                  {link.icon}
                </span>

                <span className="font-semibold">
                  {link.title}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">
            Your Overview
          </h2>

          {loading ? (
            <p className="text-center text-[#B7FF45]">
              Loading dashboard...
            </p>
          ) : error ? (
            <p className="text-center text-red-400">{error}</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {statCards.map(card => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/10 bg-[#25202D] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#B7FF45]/50"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-3xl">{card.icon}</span>

                    <span className="text-3xl font-extrabold text-[#B7FF45]">
                      {card.count}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recent Activity Feed */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              Recent Activity
            </h2>

            <span className="text-sm text-gray-400">
              Latest updates
            </span>
          </div>

          {loading ? (
            <p className="text-center text-[#B7FF45]">
              Loading activities...
            </p>
          ) : error ? (
            <p className="text-center text-red-400">{error}</p>
          ) : activities.length === 0 ? (
            <div className="rounded-2xl bg-[#25202D] p-8 text-center">
              <p className="text-4xl">🕒</p>

              <p className="mt-3 font-semibold">
                No recent activity yet
              </p>

              <p className="mt-2 text-sm text-gray-400">
                Your BorrowLoop activities will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {activities.slice(0, 10).map(activity => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#25202D] p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#352441] text-2xl">
                    {activityIcons[activity.action] || '🔄'}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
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
