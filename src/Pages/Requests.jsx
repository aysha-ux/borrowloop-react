
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

function Requests() {
  const [requests, setRequests] = useState([])

  useEffect(() => {
    axios.get('http://localhost:5000/requests')
      .then((response) => setRequests(response.data))
      .catch((error) => console.log(error))
  }, [])

  const updateStatus = async (id, status) => {
    try {
      const response = await axios.patch(
        `http://localhost:5000/requests/${id}`,
        { status }
      )

      setRequests(requests.map((request) =>
        request.id === id ? response.data : request
      ))
    } catch (error) {
      console.log(error)
      alert('Could not update request')
    }
  }

  return (
    <>
            <Header/>

        <div className="min-h-screen bg-[#1B1025] px-5 py-16 text-white">
          <h1 className="mb-10 text-center text-4xl font-bold">
            Borrow Requests
          </h1>
    
          <div className="mx-auto max-w-3xl space-y-5">
            {requests.length === 0 ? (
              <p className="text-center text-gray-400">No requests yet.</p>
            ) : (
              requests.map((request) => (
                <div key={request.id} className="rounded-2xl bg-[#25202D] p-6">
                  <h2 className="text-xl font-bold">{request.itemName}</h2>
                  <p className="mt-2 text-gray-400">
                    Requested by: {request.borrowerName}
                  </p>
                  <p className="text-gray-400">{request.borrowerEmail}</p>
    
                  <p className="mt-3">
                    Status: <span
  className={
    request.status === 'Approved' || request.status === 'Returned'
      ? 'text-[#B7FF45]'
      : request.status === 'Rejected'
      ? 'text-red-500'
      : 'text-yellow-400'
  }
>
  {request.status}
</span>
                  </p>
    
        {request.status === 'Pending' && (
      <div className="mt-5 flex gap-3">
        <button
          onClick={() => updateStatus(request.id, 'Approved')}
          className="rounded-full bg-[#B7FF45] px-5 py-2 font-bold text-[#1B1025]"
        >
          Approve
        </button>
    
        <button
          onClick={() => updateStatus(request.id, 'Rejected')}
          className="rounded-full border border-red-500 px-5 py-2 text-red-400"
        >
          Reject
        </button>
      </div>
    )}
    
    {request.status === 'Approved' && (
      <button
        onClick={() => updateStatus(request.id, 'Returned')}
        className="mt-5 rounded-full bg-[#B7FF45] px-5 py-2 font-bold text-[#1B1025]"
      >
        Mark as Returned
      </button>
    )}
                </div>
              ))
            )}
          </div>
        </div>
                <Footer/>

    </>
  )
}

export default Requests
