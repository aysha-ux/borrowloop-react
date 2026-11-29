
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'

function MyUploadedItems() {
  const [items, setItems] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('loggedInUser'))

    if (!user) {
  navigate('/login', { replace: true })
  return
}

    if (user) {
      axios.get(`http://localhost:5000/items?ownerEmail=${user.email}`)
        .then((response) => setItems(response.data))
        .catch((error) => console.log(error))
    }
  }, [])

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/items/${id}`)
      setItems(items.filter((item) => item.id !== id))
      alert('Item deleted!')
    } catch (error) {
      console.log(error)
    }
  }
  const handleEdit = async (item) => {
  const newName = prompt('Enter updated item name:', item.name)

  if (newName && newName.trim()) {
    try {
      const response = await axios.patch(
        `http://localhost:5000/items/${item.id}`,
        { name: newName.trim() }
      )

      setItems(items.map((i) =>
        i.id === item.id ? response.data : i
      ))

      alert('Item updated successfully!')
    } catch (error) {
      console.log(error)
      alert('Update failed!')
    }
  }
}

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#1B1025] px-5 py-16 text-white">
        <h1 className="mb-10 text-center text-4xl font-bold">
          My Uploaded <span className="text-[#B7FF45]">Items</span>
        </h1>

        {items.length === 0 ? (
          <p className="text-center text-gray-400">You haven't uploaded any items yet.</p>
        ) : (
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {items.map((item) => (
              <div key={item.id} className="rounded-2xl bg-[#25202D] p-6">
                <div className="text-center text-6xl">{item.icon}</div>
                <h2 className="mt-4 text-xl font-bold">{item.name}</h2>
                <p className="mt-2 text-gray-400">{item.category}</p>
                <p className="mt-2 text-[#B7FF45]">{item.availability}</p>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="mt-5 w-full rounded-full border border-red-500 py-2 text-red-400 hover:bg-red-500 hover:text-white"
                >
                  Delete Item
                </button>
                <button
  onClick={() => handleEdit(item)}
  className="mt-3 w-full rounded-full border border-[#B7FF45] py-2 text-[#B7FF45] hover:bg-[#B7FF45] hover:text-[#1B1025]"
>
  Edit Item
</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}

export default MyUploadedItems
