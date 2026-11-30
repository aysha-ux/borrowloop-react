import React, { useEffect } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'
import {
  addItemApi,
  addActivityApi
} from '../services/apiService'

function UploadItem() {
  const navigate = useNavigate()

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('loggedInUser'))

    if (!user) {
      navigate('/login', { replace: true })
    }
  }, [navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()

    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))

    if (!loggedInUser) {
      alert('Please login to upload an item!')
      navigate('/login')
      return
    }

    const formData = new FormData(e.target)

    const newItem = {
      ...Object.fromEntries(formData.entries()),
      ownerEmail: loggedInUser.email
    }

    try {
      await addItemApi(newItem)

      // Save upload activity
      try {
        await addActivityApi({
          userEmail: loggedInUser.email,
          actorName: loggedInUser.name,
          action: 'UPLOAD',
          itemName: newItem.name,
          message: `You uploaded ${newItem.name}`,
          createdAt: new Date().toISOString()
        })
      } catch (activityError) {
        console.log('Activity could not be saved:', activityError)
      }

      alert('Item uploaded successfully!')
      e.target.reset()
    } catch (error) {
      console.log(error)
      alert('Something went wrong!')
    }
  }

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#1B1025] px-6 py-16 text-white">
        <div className="mx-auto max-w-2xl rounded-2xl bg-[#25202D] p-8">

          <h1 className="text-center text-3xl font-bold">
            Upload <span className="text-[#B7FF45]">Your Item</span>
          </h1>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6">

            <div>
              <label>Item Name</label>
              <input
                name="name"
                type="text"
                placeholder="Enter item name"
                required
                className="mt-2 w-full rounded-lg border border-white/20 bg-[#1B1025] p-3 outline-none focus:border-[#B7FF45]"
              />
            </div>

            <div>
              <label>Category</label>
              <select
                name="category"
                required
                className="mt-2 w-full rounded-lg border border-white/20 bg-[#1B1025] p-3 outline-none focus:border-[#B7FF45]"
              >
                <option hidden value="">Select Category</option>
                <option>Electronics</option>
                <option>Music</option>
                <option>Books</option>
                <option>Tools</option>
                <option>Gaming</option>
              </select>
            </div>

            <div>
              <label>Owner Name</label>
              <input
                name="owner"
                type="text"
                placeholder="Enter your name"
                required
                className="mt-2 w-full rounded-lg border border-white/20 bg-[#1B1025] p-3 outline-none focus:border-[#B7FF45]"
              />
            </div>

            <div>
              <label>Item Emoji</label>
              <input
                name="icon"
                type="text"
                placeholder="Example: 📷"
                required
                className="mt-2 w-full rounded-lg border border-white/20 bg-[#1B1025] p-3 outline-none focus:border-[#B7FF45]"
              />
            </div>

            <textarea
              name="description"
              placeholder="Describe your item..."
              required
              className="w-full rounded-lg bg-[#352441] p-4 text-white outline-none"
            />

            <select
              name="availability"
              required
              className="w-full rounded-lg bg-[#352441] p-4 text-white outline-none"
            >
              <option value="">Select Availability</option>
              <option value="Available">Available</option>
              <option value="Not Available">Not Available</option>
            </select>

            <button
              type="submit"
              className="w-full rounded-full bg-[#B7FF45] py-3 font-bold text-[#1B1025] transition-transform hover:scale-105"
            >
              Upload Item
            </button>

          </form>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default UploadItem