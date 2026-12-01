
import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { FaSearch, FaArrowRight } from 'react-icons/fa'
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
    (item.name || '').toLowerCase().includes(search.toLowerCase()) &&
    (
      category.toLowerCase() === 'all' ||
      item.category?.trim().toLowerCase() === category.trim().toLowerCase()
    )
  )

  // Get unique categories, ignoring uppercase/lowercase differences
  const categories = [
    'All',
    ...new Map(
      items
        .filter(item => item.category?.trim())
        .map(item => [
          item.category.trim().toLowerCase(),
          item.category.trim()
        ])
    ).values()
  ]

  const imageBackgrounds = [
    'bg-[#DDF2EF]',
    'bg-[#FDF2EE]',
    'bg-[#E4F0FA]'
  ]

  return (
    <>
      <Header />

      <div className="min-h-screen bg-white">

        {/* Hero Section */}
        <section className="bg-[#FDF2EE] px-6 py-16 md:px-12 md:py-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">

            {/* Left - Text */}
            <div className="w-full text-center md:w-1/2 md:text-left">
              <p className="font-bold tracking-widest text-[#F85B4A]">
                EXPLORE & BORROW
              </p>

              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#26363A] md:text-5xl">
                Browse <span className="text-[#F85B4A]">Items</span>
              </h1>

              <p className="mt-4 text-base text-[#26363A]/75 md:text-lg">
                Find something useful shared by your community.
              </p>
            </div>

            {/* Right - Animation */}
            <div className="hidden w-1/2 justify-end md:flex">
              <img
                src="/browse-animation.svg"
                alt="People exchanging and sharing items"
                className="h-[220px] w-full max-w-[420px] object-contain"
              />
            </div>

          </div>
        </section>

        {/* Search and Filters */}
        <section className="px-6 pt-8 md:px-12">

          {/* Search Bar */}
          <div className="relative mx-auto max-w-2xl">
            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-lg text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for items..."
              className="w-full rounded-full border border-gray-200 bg-white py-4 pl-14 pr-6 text-[#26363A] shadow-sm outline-none transition placeholder:text-gray-400 focus:border-[#8FD6D3] focus:ring-2 focus:ring-[#8FD6D3]/30"
            />
          </div>

          {/* Category Filters */}
          <div className="mt-7 flex gap-3 overflow-x-auto pb-3 md:flex-wrap md:justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  category.toLowerCase() === cat.toLowerCase()
                    ? 'bg-[#D6E85A] text-[#26363A]'
                    : 'border border-gray-200 bg-white text-[#26363A] hover:border-[#8FD6D3] hover:bg-[#F0FAF9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Items Section */}
        <section className="px-6 py-12 md:px-12 md:py-16">
          <div className="mx-auto max-w-7xl">

            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-[#26363A]">
                  {category === 'All' ? 'Explore Items' : category}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Find something useful to borrow
                </p>
              </div>

              {!loading && (
                <span className="text-sm font-medium text-gray-500">
                  {filteredItems.length} items
                </span>
              )}
            </div>

            {loading ? (
              <p className="py-20 text-center font-semibold text-[#26363A]">
                Loading items...
              </p>
            ) : filteredItems.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-5xl">🔍</p>

                <h3 className="mt-4 text-xl font-bold text-[#26363A]">
                  No items found
                </h3>

                <p className="mt-2 text-gray-500">
                  Try another search or category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

                {filteredItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >

                    {/* Item Icon Area */}
                    <div
                      className={`relative flex h-52 items-center justify-center text-7xl ${
                        imageBackgrounds[index % 3]
                      }`}
                    >
                      <span className="transition-transform duration-300 group-hover:scale-110">
                        {item.icon || '📦'}
                      </span>

                      {/* Availability Badge */}
                      <span
                        className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold ${
                          item.availability === 'Available'
                            ? 'bg-green-100 text-green-700'
                            : item.availability === 'Not Available'
                              ? 'bg-red-100 text-red-600'
                              : item.availability === 'Returned'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {item.availability || 'Availability not set'}
                      </span>
                    </div>

                    {/* Item Details */}
                    <div className="p-5">
                      <p className="text-sm font-semibold text-[#55BDB7]">
                        {item.category || 'Uncategorized'}
                      </p>

                      <h3 className="mt-2 text-xl font-bold text-[#26363A]">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        Shared by{' '}
                        <span className="font-semibold text-[#26363A]">
                          {item.owner}
                        </span>
                      </p>

                      <button
                        onClick={() => navigate(`/item/${item.id}`)}
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#F85B4A] py-3 font-bold text-white transition hover:bg-[#e94d3d]"
                      >
                        View Details <FaArrowRight />
                      </button>
                    </div>
                  </div>
                ))}

              </div>
            )}
          </div>
        </section>
      </div>

      <Footer />
    </>
  )
}

export default Browse
