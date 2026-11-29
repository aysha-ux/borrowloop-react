import React from 'react'
import { Link } from 'react-router-dom'


function Header() {
  return (
    <nav className="flex items-center justify-between px-10 py-6 border-b border-white/10">

      <h1 className="text-2xl font-extrabold">
        Borrow<span className="text-[#B7FF45]">Loop.</span>
      </h1>

      <div className="hidden md:flex gap-10 text-gray-300">
        <a href="/" className="text-[#B7FF45]">Home</a>
        <a href="/browse" className="hover:text-[#B7FF45]">Browse Items</a>
        <a href="/how-it-works" className="hover:text-[#B7FF45]">How It Works</a>
        <Link to="/upload">Upload Item</Link>
<Link to="/requests">Requests</Link>
<Link to="/profile">My Profile</Link>
<Link to="/my-requests">My Requests</Link>
<Link to="/my-items">My Items</Link>
      </div>

      <div className="flex gap-3">
        <button className="rounded-full border border-white/30 px-5 py-2">
          Login
        </button>

        <button className="rounded-full bg-[#B7FF45] px-5 py-2 font-bold text-[#1B1025]">
          Sign Up
        </button>
      </div>

    </nav>
  )
}

export default Header
