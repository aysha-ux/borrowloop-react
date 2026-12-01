
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
<footer className="relative overflow-hidden border-t border-[#E5EEEC] bg-[#F7FAF9] px-6 pt-14 md:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <Link to="/" className="text-3xl font-extrabold tracking-tight text-[#26363A]">
            Borrow<span className="text-[#F85B4A]">Loop.</span>
          </Link>

          <p className="mt-3 font-semibold text-[#26363A]">
            Borrow More. Buy Less. Share More.
          </p>

          <p className="mt-4 max-w-xs text-sm leading-6 text-gray-500">
            A community marketplace to borrow, share and reuse useful items.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-[#26363A]">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-600">
            <Link to="/" className="transition hover:text-[#F85B4A]">Home</Link>
            <Link to="/browse" className="transition hover:text-[#F85B4A]">Browse Items</Link>
            <Link to="/upload" className="transition hover:text-[#F85B4A]">Upload Item</Link>
            <Link to="/dashboard" className="transition hover:text-[#F85B4A]">Dashboard</Link>
            <Link to="/profile" className="transition hover:text-[#F85B4A]">My Profile</Link>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-[#26363A]">
            Categories
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-600">
            <span>Electronics</span>
            <span>Books</span>
            <span>Gaming</span>
            <span>Tools</span>
          </div>
        </div>

        {/* Community */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-[#26363A]">
            Share More. Waste Less.
          </h3>

          <p className="text-sm leading-6 text-gray-500">
            Be part of a community that makes sharing useful things easier and more sustainable.
          </p>

          <div className="mt-5 inline-flex rounded-full bg-[#DDF2EF] px-4 py-2 text-sm font-semibold text-[#26363A]">
            Made for sharing <span className="ml-2 text-[#F85B4A]">♥</span>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200 py-6 text-center">
        <p className="text-sm text-gray-500">
          © 2026 BorrowLoop. Made for a sharing community.
          <span className="ml-2 text-[#F85B4A]">♥</span>
        </p>
      </div>

    </footer>
  )
}

export default Footer
