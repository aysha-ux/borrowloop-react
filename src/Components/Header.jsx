import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { getAllRequestsApi } from '../services/apiService'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('loggedInUser'))
    } catch {
      return null
    }
  })

  const [notificationCount, setNotificationCount] = useState(0)

  const navigate = useNavigate()
  const location = useLocation()

  // Notification logic
  useEffect(() => {
    if (!user?.email) {
      setNotificationCount(0)
      return
    }

    const seenKey = `borrowloopSeenNotifications_${user.email}`

    const fetchNotifications = async () => {
      try {
        const response = await getAllRequestsApi()

        const requests = Array.isArray(response)
          ? response
          : Array.isArray(response?.data)
            ? response.data
            : []

        const seenNotifications = JSON.parse(
          localStorage.getItem(seenKey) || '[]'
        )

        const myNotifications = []

        requests.forEach((request) => {
          const status = request.status?.toLowerCase()

          if (
            request.ownerEmail?.toLowerCase() === user.email.toLowerCase() &&
            status === 'pending'
          ) {
            myNotifications.push(`owner:${request.id}:pending`)
          }

          // Borrower: approved or rejected requests
          if (
            request.borrowerEmail?.toLowerCase() === user.email.toLowerCase() &&
            ['approved', 'rejected'].includes(status)
          ) {
            myNotifications.push(
              `borrower:${request.id}:${status}`
            )
          }
        })

        // Mark notifications as seen on their relevant pages
        let updatedSeen = [...seenNotifications]

        if (location.pathname === '/requests') {
          const ownerNotifications = myNotifications.filter(
            (notification) => notification.startsWith('owner:')
          )

          updatedSeen = [...new Set([...updatedSeen, ...ownerNotifications])]
        }

        if (location.pathname === '/my-requests') {
          const borrowerNotifications = myNotifications.filter(
            (notification) => notification.startsWith('borrower:')
          )

          updatedSeen = [...new Set([...updatedSeen, ...borrowerNotifications])]
        }

        localStorage.setItem(seenKey, JSON.stringify(updatedSeen))

        const unreadCount = myNotifications.filter(
          (notification) => !updatedSeen.includes(notification)
        ).length

        setNotificationCount(unreadCount)

      } catch (error) {
        console.error('Notification error:', error)
      }
    }

    fetchNotifications()

    const interval = setInterval(fetchNotifications, 5000)

    return () => clearInterval(interval)

  }, [user, location.pathname])

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    setUser(null)
    setNotificationCount(0)
    setMenuOpen(false)
    alert('Logged out successfully!')
    navigate('/login')
  }

  const closeMenu = () => setMenuOpen(false)

  const goToHowItWorks = () => {
    setMenuOpen(false)

    if (location.pathname === '/') {
      document.getElementById('how-it-works')?.scrollIntoView({
        behavior: 'smooth'
      })
    } else {
      navigate('/#how-it-works')
    }
  }

  // Reusable notification badge
  const NotificationBadge = () => {
    if (notificationCount === 0) return null

    return (
      <span className="ml-1 inline-flex min-w-5 h-5 items-center justify-center rounded-full bg-[#F85B4A] px-1.5 text-[11px] font-bold text-white">
        {notificationCount > 99 ? '99+' : notificationCount}
      </span>
    )
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-[#DDEBE8] bg-[#F1F8F7] px-6 py-5 shadow-sm md:px-10">

      <div className="flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-[#26363A]">
          Borrow<span className="text-[#F85B4A]">Loop.</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#26363A]">

          <Link to="/" className="transition hover:text-[#F85B4A]">
            Home
          </Link>

          <Link to="/browse" className="transition hover:text-[#F85B4A]">
            Browse Items
          </Link>

          {user && (
            <>
              <Link to="/upload" className="transition hover:text-[#F85B4A]">
                Upload Item
              </Link>

              <Link to="/dashboard" className="transition hover:text-[#F85B4A]">
                Dashboard
                <NotificationBadge />
              </Link>

              <Link to="/profile" className="transition hover:text-[#F85B4A]">
                My Profile
              </Link>
            </>
          )}
        </div>

        {/* Desktop Login / Logout */}
        <div className="hidden lg:flex items-center gap-3">

          {user ? (
            <>
              <span className="text-sm font-bold text-[#26363A]">
                {user.name}
              </span>

              <button
                onClick={handleLogout}
                className="rounded-full border border-[#FF6700]/90 px-5 py-2 text-sm font-semibold text-[#26363A] transition hover:border-[#F85B4A] hover:text-[#F85B4A]"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full border border-[#26363A]/30 px-5 py-2 text-sm font-semibold text-[#26363A] transition hover:border-[#F85B4A] hover:text-[#F85B4A]"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-full bg-[#F85B4A] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#e94d3d]"
              >
                Sign Up
              </Link>
            </>
          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl text-[#26363A] transition hover:text-[#F85B4A] lg:hidden"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>

      {/* Mobile Expanded Menu */}
      {menuOpen && (
        <div className="mt-6 flex flex-col gap-5 border-t border-gray-100 pt-5 text-sm font-semibold text-[#26363A] lg:hidden">

          <Link to="/" onClick={closeMenu}>Home</Link>

          <Link to="/browse" onClick={closeMenu}>Browse Items</Link>

          {user ? (
            <>
              <Link to="/upload" onClick={closeMenu}>Upload Item</Link>

              <Link to="/dashboard" onClick={closeMenu} className="flex items-center">
                Dashboard
                <NotificationBadge />
              </Link>

              <Link to="/profile" onClick={closeMenu}>My Profile</Link>

              <button
                onClick={handleLogout}
                className="text-left font-semibold text-[#F85B4A]"
              >
                Logout ({user.name})
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu}>Login</Link>

              <Link
                to="/register"
                onClick={closeMenu}
                className="font-bold text-[#F85B4A]"
              >
                Sign Up
              </Link>
            </>
          )}

        </div>
      )}

    </nav>
  )
}

export default Header