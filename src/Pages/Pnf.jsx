
import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div className="min-h-screen bg-[#1B1025] flex flex-col items-center justify-center text-center px-5">

      <h1 className="text-8xl font-bold text-[#B7FF45]">
        404
      </h1>

      <h2 className="text-3xl font-bold text-white mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 mt-3">
        Oops! The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-8 bg-[#B7FF45] text-[#1B1025] px-6 py-3 rounded-lg font-semibold hover:bg-[#a5ed35] transition"
      >
        Back to Home
      </Link>

    </div>
  )
}

export default Pnf
