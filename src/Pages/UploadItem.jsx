
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'
import {
  FaBoxOpen,
  FaTag,
  FaUser,
  FaSmile,
  FaAlignLeft,
  FaCheckCircle,
  FaCloudUploadAlt
} from 'react-icons/fa'
import {
  addItemApi,
  addActivityApi
} from '../services/apiService'

function UploadItem() {
  const navigate = useNavigate()
  const [category, setCategory] = useState('')
const [customCategory, setCustomCategory] = useState('')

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

   const selectedCategory =
  category === 'Other' ? customCategory.trim() : category

if (!selectedCategory) {
  alert('Please enter a category!')
  return
}

const newItem = {
  ...Object.fromEntries(formData.entries()),
  category: selectedCategory,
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
      setCategory('')
setCustomCategory('')
    } catch (error) {
      console.log(error)
      alert('Something went wrong!')
    }
  }

  const inputStyle = "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-[#26363A] outline-none transition placeholder:text-gray-400 focus:border-[#8FD6D3] focus:ring-2 focus:ring-[#8FD6D3]/30"

  const labelStyle = "flex items-center gap-2 text-sm font-bold text-[#26363A]"

  return (
    <>
      <Header />

      <div className="min-h-screen bg-white">

        
{/* Hero Section */}
<section className="bg-[#FDF2EE] px-6 py-8 md:px-12 md:py-6">
  <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">

    {/* Left - Text */}
    <div className="w-full text-center md:w-1/2 md:text-left mx-20">
      <p className="font-bold tracking-widest text-[#F85B4A]">
        GIVE YOUR ITEMS A SECOND LIFE
      </p>

      <h1 className="mt-3 text-4xl font-extrabold text-[#26363A] md:text-5xl">
        Share What You <span className="text-[#F85B4A]">Own.</span>
      </h1>

      <p className="mt-4 text-[#26363A]/75">
        Upload an item and let someone in your community borrow it.
      </p>
    </div>

    {/* Right - Animation */}
    <div className="hidden w-1/2 justify-end md:flex mx-20">
      <img
        src="/Share.svg"
        alt="Sharing items with the community"
        className="h-[220px] w-full max-w-[420px] object-contain"
      />
    </div>

  </div>
</section>


        {/* Upload Form */}
        <section className="px-6 py-12 md:py-16">
          <div className="mx-auto max-w-2xl">

            <div className="mb-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DDF2EF] text-xl text-[#26363A]">
                  <FaBoxOpen />
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold text-[#26363A]">
                    Item Information
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Fill in the details below to list your item.
                  </p>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm md:p-9"
            >

              {/* Item Name */}
              <div>
                <label className={labelStyle}>
                  <FaBoxOpen className="text-[#55BDB7]" />
                  Item Name
                </label>

                <input
                  name="name"
                  type="text"
                  placeholder="Enter item name"
                  required
                  className={inputStyle}
                />
              </div>

             {/* Category */}
<div>
  <label className={labelStyle}>
    <FaTag className="text-[#55BDB7]" />
    Category
  </label>

  <select
    name="category"
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    required
    className={inputStyle}
  >
    <option value="">Select Category</option>
    <option>Electronics</option>
    <option>Music</option>
    <option>Books</option>
    <option>Tools</option>
    <option>Gaming</option>
    <option value="Other">+ Add New Category</option>
  </select>

  {category === 'Other' && (
    <input
      type="text"
      value={customCategory}
      onChange={(e) => setCustomCategory(e.target.value)}
      placeholder="Enter your new category"
      required
      className={inputStyle}
    />
  )}
</div>

              {/* Owner Name */}
              <div>
                <label className={labelStyle}>
                  <FaUser className="text-[#55BDB7]" />
                  Owner Name
                </label>

                <input
                  name="owner"
                  type="text"
                  placeholder="Enter your name"
                  required
                  className={inputStyle}
                />
              </div>

              {/* Item Emoji */}
              <div>
                <label className={labelStyle}>
                  <FaSmile className="text-[#55BDB7]" />
                  Item Emoji
                </label>

                <input
                  name="icon"
                  type="text"
                  placeholder="Example: 📷"
                  required
                  className={inputStyle}
                />
              </div>

              {/* Description */}
              <div>
                <label className={labelStyle}>
                  <FaAlignLeft className="text-[#55BDB7]" />
                  Description
                </label>

                <textarea
                  name="description"
                  rows="4"
                  placeholder="Describe your item..."
                  required
                  className={`${inputStyle} resize-none`}
                />
              </div>

              {/* Availability */}
              <div>
                <label className={labelStyle}>
                  <FaCheckCircle className="text-[#55BDB7]" />
                  Availability
                </label>

                <select
                  name="availability"
                  required
                  defaultValue=""
                  className={inputStyle}
                >
                  <option disabled value="">Select Availability</option>
                  <option value="Available">Available</option>
                  <option value="Not Available">Not Available</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#F85B4A] py-4 font-bold text-white transition hover:bg-[#e94d3d]"
              >
                <FaCloudUploadAlt className="text-lg" />
                Upload Item
              </button>

            </form>
          </div>
        </section>
      </div>

      <Footer />
    </>
  )
}

export default UploadItem
