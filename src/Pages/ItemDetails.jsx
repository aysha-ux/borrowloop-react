import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

function ItemDetails() {
  const { id } = useParams()
const [item, setItem] = useState(null)
const [borrowerName, setBorrowerName] = useState('')
const [borrowerEmail, setBorrowerEmail] = useState('')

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
  await axios.post('http://localhost:5000/requests', {
  itemId: item.id,
  itemName: item.name,
  owner: item.owner,
  ownerEmail: item.ownerEmail,
  borrowerName,
  borrowerEmail,
  status: 'Pending'
})

    alert('Borrow request sent!')
    setBorrowerName('')
    setBorrowerEmail('')
  } catch (error) {
    console.log(error)
    alert('Request failed!')
  }
}

 return (
<>
        <Header/>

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
  
   
{item.availability === 'Available' ? (
  <form onSubmit={handleRequest} className="mx-auto mt-8 max-w-xl space-y-4">
    <h2 className="text-2xl font-bold">Request to Borrow</h2>

    <input
      value={borrowerName}
      onChange={(e) => setBorrowerName(e.target.value)}
      placeholder="Your Name"
      required
      className="w-full rounded-lg bg-[#25202D] p-4 text-white"
    />

    <input
      type="email"
      value={borrowerEmail}
      onChange={(e) => setBorrowerEmail(e.target.value)}
      placeholder="Your Email"
      required
      className="w-full rounded-lg bg-[#25202D] p-4 text-white"
    />

    <button
      type="submit"
      className="w-full rounded-full bg-[#B7FF45] py-3 font-bold text-[#1B1025]"
    >
      Send Borrow Request
    </button>
  </form>
) : (
  <p className="mx-auto mt-8 max-w-xl rounded-xl bg-[#25202D] p-5 text-center text-red-400">
    This item is currently unavailable for borrowing.
  </p>
)}

  
    </div>
            <Footer/>

</>
)
}

export default ItemDetails