import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { Link } from 'react-router-dom'

function ItemDetails() {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))

  useEffect(() => {
    axios.get(`http://localhost:5000/items/${id}`)
      .then((response) => {
        setItem(response.data)
      })
      .catch((error) => {
        console.log(error)
      })
  }, [id])

  if (!item) {
    return <h2 className="text-center text-white">Loading...</h2>
  }


  const handleRequest = async (e) => {
    e.preventDefault()
    

    try {
      // Check existing requests
      const response = await axios.get(
        `http://localhost:5000/requests?itemId=${item.id}&borrowerEmail=${loggedInUser.email}`
      )

      const existingRequest = response.data.find(
        (request) =>
          request.status === 'Pending' ||
          request.status === 'Approved'
      )

      if (existingRequest) {
        alert('You already have an active request for this item!')
        return
      }

      // Send new request
      await axios.post('http://localhost:5000/requests', {
        itemId: item.id,
        itemName: item.name,
        owner: item.owner,
        ownerEmail: item.ownerEmail,
        borrowerName: JSON.parse(localStorage.getItem('loggedInUser')).name,
        borrowerEmail: JSON.parse(localStorage.getItem('loggedInUser')).email,
        status: 'Pending'
      })

      alert('Borrow request sent!')


    } catch (error) {
      console.log(error)
      alert('Request failed!')
    }
  }


  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#1B1025] px-10 py-16 text-white">
        <div className="mx-auto max-w-xl rounded-2xl bg-[#25202D] p-10 text-center">
          <div className="text-8xl">{item.icon}</div>

          <p className="mt-6 text-[#B7FF45]">{item.category}</p>

          <h1 className="mt-3 text-3xl font-bold">{item.name}</h1>

          <p className="mt-4 text-gray-400">
            Shared by {item.owner}
          </p>
          <p className="mt-4 text-gray-300">
            {item.description || 'No description provided'}
          </p>

          <p className="mt-4 font-semibold text-[#B7FF45]">
            Availability: {item.availability || 'Not specified'}
          </p>
        </div>



        {!loggedInUser ? (
          <p className="mx-auto mt-8 max-w-xl rounded-xl bg-[#25202D] p-5 text-center text-yellow-400">
            Please login to borrow this item.
            <Link to="/login" className="ml-2 text-[#B7FF45] underline">
              Login here
            </Link>
          </p>
        ) : item.availability !== 'Available' ? (
          <p className="mx-auto mt-8 max-w-xl rounded-xl bg-[#25202D] p-5 text-center text-red-400">
            This item is currently unavailable for borrowing.
          </p>
        ) : JSON.parse(localStorage.getItem('loggedInUser'))?.email === item.ownerEmail ? (
          <p className="mx-auto mt-8 max-w-xl rounded-xl bg-[#25202D] p-5 text-center text-yellow-400">
            You cannot borrow your own item.
          </p>
        ) : (
          <form onSubmit={handleRequest} className="mx-auto mt-8 max-w-xl space-y-4">
            <h2 className="text-2xl font-bold">Request to Borrow</h2>

            <div className="rounded-lg bg-[#352441] p-4 text-left">
              <p className="font-semibold">{loggedInUser.name}</p>
              <p className="mt-1 text-sm text-gray-400">{loggedInUser.email}</p>
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-[#B7FF45] py-3 font-bold text-[#1B1025]"
            >
              Send Borrow Request
            </button>
          </form>
        )}

      </div>
      <Footer />

    </>
  )
}

export default ItemDetails