
import React from 'react'
import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'

function Pnf() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFFFFF] px-5 text-center">

     

     
 <div className="animate-hero-enter-delay flex items-center justify-center">
           <img
  src="/pnf.svg"
  alt="Shopping and sharing illustration"
  className="animate-hero-float h-auto w-full max-w-[580px]"
/>
          </div>

      <h2 className="mt-4 text-3xl font-extrabold text-[#26363A] md:text-4xl">
        Looks like you're lost!
      </h2>

      <p className="mt-4 max-w-md text-base leading-7 text-gray-600">
        Oops! The page you're looking for doesn't exist or may have been moved.
        Let's get you back to BorrowLoop.
      </p>

      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#26363A] px-7 py-3.5 font-semibold text-white transition hover:bg-[#E9F7B8] hover:text-black border border-black"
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

