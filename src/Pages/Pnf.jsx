
import React from 'react'
import { Link } from 'react-router-dom'
import { FaArrowLeft, FaCompass } from 'react-icons/fa'

function Pnf() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDF2EE] px-5 text-center">

      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#DDF2EF] text-3xl text-[#26363A]">
        <FaCompass />
      </div>

      <h1 className="text-8xl font-extrabold tracking-tight text-[#F85B4A] md:text-9xl">
        404
      </h1>

      <h2 className="mt-4 text-3xl font-extrabold text-[#26363A] md:text-4xl">
        Looks like you're lost!
      </h2>

      <p className="mt-4 max-w-md text-base leading-7 text-gray-600">
        Oops! The page you're looking for doesn't exist or may have been moved.
        Let's get you back to BorrowLoop.
      </p>

      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#26363A] px-7 py-3.5 font-semibold text-white transition hover:bg-[#F85B4A]"
      >
        <FaArrowLeft />
        Back to Home
      </Link>

      <p className="mt-12 text-sm font-medium text-[#26363A]">
        Borrow<span className="text-[#F85B4A]">Loop.</span>
        <span className="ml-2 text-gray-400">Borrow More. Buy Less.</span>
      </p>

    </div>
  )
}

export default Pnf
