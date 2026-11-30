
import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('loggedInUser'))
  )

  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    setUser(null)
    setMenuOpen(false)
    alert('Logged out successfully!')
    navigate('/login')
  }

  const closeMenu = () => setMenuOpen(false)

  const location = useLocation()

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
    <nav className="border-b border-white/10 bg-[#1B1025] px-6 py-5 md:px-10">

      <div className="flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold">
          Borrow<span className="text-[#B7FF45]">Loop.</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6 text-gray-300">

          <Link to="/" className="hover:text-[#B7FF45]">Home</Link>
          <Link to="/browse" className="hover:text-[#B7FF45]">Browse Items</Link>
         
          {user && (
            <>
              <Link to="/upload" className="hover:text-[#B7FF45]">Upload Item</Link>
              <Link to="/requests" className="hover:text-[#B7FF45]">Requests</Link>
              <Link to="/profile" className="hover:text-[#B7FF45]">My Profile</Link>
              <Link to="/my-requests" className="hover:text-[#B7FF45]">My Requests</Link>
              <Link to="/my-items" className="hover:text-[#B7FF45]">My Items</Link>

            </>
          )}
           <button
            onClick={goToHowItWorks}
            className="hover:text-[#B7FF45]"
          >
            How It Works
          </button>

        </div>

        {/* Desktop Login / Logout */}
        <div className="hidden lg:flex items-center gap-3">

          {user ? (
            <>
              <span className="text-[#B7FF45]">{user.name}</span>
              <button
                onClick={handleLogout}
                className="rounded-full border border-white/30 px-5 py-2 hover:border-red-400 hover:text-red-400"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full border border-white/30 px-5 py-2"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-full bg-[#B7FF45] px-5 py-2 font-bold text-[#1B1025]"
              >
                Sign Up
              </Link>
            </>
          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl text-[#B7FF45] lg:hidden"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>

      {/* Mobile Expanded Menu */}
      {menuOpen && (
        <div className="mt-6 flex flex-col gap-5 border-t border-white/10 pt-5 text-gray-300 lg:hidden">

          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/browse" onClick={closeMenu}>Browse Items</Link>
          <button
            onClick={goToHowItWorks}
            className="text-left hover:text-[#B7FF45]"
          >
            How It Works
          </button>
          {user ? (
            <>
              <Link to="/upload" onClick={closeMenu}>Upload Item</Link>
              <Link to="/requests" onClick={closeMenu}>Requests</Link>
              <Link to="/profile" onClick={closeMenu}>My Profile</Link>
              <Link to="/my-requests" onClick={closeMenu}>My Requests</Link>
              <Link to="/my-items" onClick={closeMenu}>My Items</Link>

              <button onClick={handleLogout} className="text-left text-red-400">
                Logout ({user.name})
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu}>Login</Link>
              <Link to="/register" onClick={closeMenu} className="text-[#B7FF45]">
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
