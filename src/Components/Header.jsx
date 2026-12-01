
import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('loggedInUser'))
  )

  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    setUser(null)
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

  return (
    <nav className="border-b border-gray-100 bg-white px-6 py-5 md:px-10">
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
                className="rounded-full border border-[#26363A]/30 px-5 py-2 text-sm font-semibold text-[#26363A] transition hover:border-[#F85B4A] hover:text-[#F85B4A]"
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
              <Link to="/dashboard" onClick={closeMenu}>Dashboard</Link>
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
