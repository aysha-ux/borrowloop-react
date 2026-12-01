
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'
import {
  getAllItemsApi,
  deleteItemApi,
  updateItemApi
} from '../services/apiService'
import {
  FaBoxOpen,
  FaEdit,
  FaTrash,
  FaPlus,
  FaTag
} from 'react-icons/fa'

function MyUploadedItems() {
  const [items, setItems] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchItems = async () => {
      const user = JSON.parse(localStorage.getItem('loggedInUser'))

      if (!user) {
        navigate('/login', { replace: true })
        return
      }

      try {
        const response = await getAllItemsApi()
        const myItems = response.data.filter(
          (item) => item.ownerEmail === user.email
        )
        setItems(myItems)
      } catch (error) {
        console.log(error)
      }
    }

    fetchItems()
  }, [navigate])

  const handleDelete = async (id) => {
    try {
      await deleteItemApi(id)
      setItems((prevItems) =>
        prevItems.filter((item) => item.id !== id)
      )
      alert('Item deleted!')
    } catch (error) {
      console.log(error)
      alert('Delete failed!')
    }
  }

  const handleEdit = async (item) => {
    const newName = prompt('Enter updated item name:', item.name)

    if (newName && newName.trim()) {
      try {
        const response = await updateItemApi(item.id, {
          name: newName.trim()
        })

        setItems((prevItems) =>
          prevItems.map((i) =>
            i.id === item.id ? response.data : i
          )
        )

        alert('Item updated successfully!')
      } catch (error) {
        console.log(error)
        alert('Update failed!')
      }
    }
  }

  const backgrounds = [
    'bg-[#DDF2EF]',
    'bg-[#FDF2EE]',
    'bg-[#E4F0FA]',
    'bg-[#F0F4C9]'
  ]

  return (
    <>
      <Header />

      <main className="min-h-screen bg-white">
        {/* Heading */}
        <section className="bg-[#FDF2EE] px-6 py-16 text-center md:py-20">
          <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#F85B4A]">
            Your contributions
          </p>

          <h1 className="text-3xl font-extrabold text-[#26363A] md:text-5xl">
            My Uploaded <span className="text-[#F85B4A]">Items</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 md:text-base">
            Keep track of the things you've shared with the BorrowLoop community.
          </p>

          <button
            onClick={() => navigate('/upload')}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#26363A] px-6 py-3 font-semibold text-white transition hover:bg-[#F85B4A]"
          >
            <FaPlus />
            Upload New Item
          </button>
        </section>

        {/* Uploaded items */}
        <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16">
          {items.length === 0 ? (
            <div className="mx-auto max-w-lg py-16 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#DDF2EF] text-3xl text-[#26363A]">
                <FaBoxOpen />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-[#26363A]">
                Nothing shared yet!
              </h2>

              <p className="mt-3 text-gray-500">
                Your uploaded items will appear here. Start sharing something useful with your community.
              </p>

              <button
                onClick={() => navigate('/upload')}
                className="mt-6 rounded-full bg-[#F85B4A] px-7 py-3 font-semibold text-white transition hover:bg-[#26363A]"
              >
                Upload Your First Item
              </button>
            </div>
          ) : (
            <>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-[#26363A]">
                    Your Listings
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Items you've added to the community
                  </p>
                </div>

                <span className="rounded-full bg-[#F0F4C9] px-4 py-2 text-sm font-bold text-[#26363A]">
                  {items.length} {items.length === 1 ? 'Item' : 'Items'}
                </span>
              </div>

              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    {/* Item display */}
                    <div
                      className={`flex h-48 items-center justify-center ${
                        backgrounds[index % backgrounds.length]
                      }`}
                    >
                      <span className="text-7xl">
                        {item.icon || '📦'}
                      </span>
                    </div>

                    {/* Item details */}
                    <div className="p-6">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                          <FaTag className="text-[#55BDB7]" />
                          {item.category}
                        </span>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            item.availability === 'Available'
                              ? 'bg-[#F0F4C9] text-[#53621B]'
                              : 'bg-[#FCE5DF] text-[#C44335]'
                          }`}
                        >
                          {item.availability}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-[#26363A]">
                        {item.name}
                      </h3>

                      {item.description && (
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                          {item.description}
                        </p>
                      )}

                      {/* Actions */}
                      <div className="mt-6 flex gap-3">
                        <button
                          onClick={() => handleEdit(item)}
                          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#DDF2EF] py-2.5 text-sm font-bold text-[#26363A] transition hover:bg-[#8FD6D3]"
                        >
                          <FaEdit />
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(item.id)}
                          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#F85B4A] py-2.5 text-sm font-bold text-[#F85B4A] transition hover:bg-[#F85B4A] hover:text-white"
                        >
                          <FaTrash />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </main>

      <Footer />
    </>
  )
}

export default MyUploadedItems
