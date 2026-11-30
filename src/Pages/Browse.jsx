
import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getAllItemsApi } from '../services/apiService'
import Footer from '../Components/Footer'
import Header from '../Components/Header'

function Browse() {

  const [search, setSearch] = useState('')
  const [searchParams] = useSearchParams()
  const [category, setCategory] = useState(
    searchParams.get('category') || 'All'
  )
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()

  // Fetch all items
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await getAllItemsApi()
        setItems(response.data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

  // Search and category filtering
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || item.category === category)
  )

  if (loading) {
    return <h2 className="mt-20 text-center text-white">Loading items...</h2>
  }

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#1B1025] px-10 py-16 text-white">

        <div className="text-center">
          <p className="font-semibold tracking-widest text-[#B7FF45]">
            EXPLORE & BORROW
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            Browse <span className="text-[#B7FF45]">Items</span>
          </h1>

          <p className="mt-3 text-gray-400">
            Find something useful shared by your community.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mx-auto mt-10 max-w-xl">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for items..."
            className="w-full rounded-full border border-white/20 bg-[#25202D] px-6 py-4 text-white outline-none focus:border-[#B7FF45]"
          />
        </div>

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {['All', 'Electronics', 'Music', 'Books', 'Tools', 'Gaming'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-6 py-2 font-semibold transition-all duration-300 ${
                category === cat
                  ? 'bg-[#B7FF45] text-[#1B1025]'
                  : 'border border-white/20 text-white hover:border-[#B7FF45]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {filteredItems.length === 0 ? (
            <p className="col-span-full text-center text-gray-400">
              No items found.
            </p>
          ) : (
            filteredItems.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#25202D] transition-all duration-300 hover:-translate-y-2 hover:border-[#B7FF45] hover:shadow-lg"
              >

                <div className="flex h-48 items-center justify-center bg-[#42145B] text-7xl">
                  {item.icon || '📦'}
                </div>

                <div className="p-5">
                  <p className="text-sm text-[#B7FF45]">{item.category}</p>

                  <h2 className="mt-2 text-xl font-bold">{item.name}</h2>

                  {/* Availability Status */}
                  <p
                    className={`mt-2 text-sm font-semibold ${
                      item.availability === 'Available'
                        ? 'text-[#B7FF45]'
                        : item.availability === 'Not Available'
                          ? 'text-red-400'
                          : 'text-gray-400'
                    }`}
                  >
                    {item.availability || 'Availability not set'}
                  </p>

                  <p className="mt-2 text-sm text-gray-400">
                    Shared by {item.owner}
                  </p>

                  <button
                    onClick={() => navigate(`/item/${item.id}`)}
                    className="mt-5 w-full rounded-full bg-[#B7FF45] py-3 font-bold text-[#1B1025] transition-transform hover:scale-105"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))
          )}

        </div>
      </div>

      <Footer />
    </>
  )
}

export default Browse
