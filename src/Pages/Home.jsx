import React, { useState, useEffect } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Home() {

const [popularItems, setPopularItems] = useState([])
const [loading, setLoading] = useState(true)

useEffect(() => {
  axios.get('http://localhost:5000/items')
    .then((response) => {
      setPopularItems(response.data.slice(0, 3))
    })
    .catch((error) => console.log(error))
    .finally(() => setLoading(false))
}, [])

  useEffect(() => {
  if (window.location.hash === '#how-it-works') {
    setTimeout(() => {
      document.getElementById('how-it-works')?.scrollIntoView({
        behavior: 'smooth'
      })
    }, 100)
  }
}, [])

  return (
    <>
        <Header/>

      {/* Hero Section */}
      <section className="grid min-h-[600px] items-center gap-12 px-10 py-20 md:grid-cols-2">

        <div>
          <span className="inline-block rounded-full border border-[#B7FF45]/40 bg-[#B7FF45]/10 px-5 py-2 text-sm text-[#B7FF45]">
            ✦ BORROW ✦ SHARE ✦ REUSE
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight md:text-7xl">
            Borrow More.
            <span className="block text-[#B7FF45]">Buy Less.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-300">
            Why buy things you'll only use once? Borrow what you need,
            share what you have, and make sharing the new normal.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">

  <Link
    to="/browse"
    className="rounded-full bg-[#B7FF45] px-8 py-4 font-bold text-[#1B1025] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_30px_#B7FF4560] active:scale-95"
  >
    Explore Items →
  </Link>

  <Link
    to="/upload"
    className="rounded-full border border-white/40 px-8 py-4 font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-[#B7FF45] hover:bg-[#B7FF45] hover:text-[#1B1025]"
  >
    Start Lending
  </Link>

</div>
        </div>

        <div className="flex justify-center">
          <div className="animate-float flex h-80 w-80 items-center justify-center rounded-full bg-gradient-to-br from-[#42145B] to-[#7438D8] text-9xl transition-transform duration-500 hover:scale-110 hover:rotate-3 md:h-96 md:w-96">
            📦
          </div>
        </div>

      </section>

      {/* Categories Section */}
      <section className="px-10 py-20">
        <p className="text-sm font-semibold tracking-widest text-[#B7FF45]">
          EXPLORE
        </p>

        <h2 className="mt-3 text-4xl font-bold">
          What do you need <span className="text-[#B7FF45]">today?</span>
        </h2>

        <p className="mt-3 text-gray-400">
          Find useful things shared by people around you.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
          {[
            { name: 'Electronics', icon: '💻' },
            { name: 'Books', icon: '📚' },
            { name: 'Gaming', icon: '🎮' },
            { name: 'Tools', icon: '🛠️' }
          ].map((category) => (
           <Link
  key={category.name}
  to={`/browse?category=${encodeURIComponent(category.name)}`}
  className="group rounded-2xl border border-white/10 bg-[#25202D] p-7 text-center transition-all duration-300 hover:-translate-y-3 hover:border-[#B7FF45] hover:bg-[#352441] hover:shadow-[0_12px_35px_#B7FF4520]"
>
  <div className="text-5xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-[360deg]">
    {category.icon}
  </div>
  <h3 className="mt-4 font-semibold">{category.name}</h3>
</Link>
          ))}
        </div>
      </section>

     
{/* Popular Items Section */}
<section className="px-10 py-20">
  <p className="text-sm font-semibold tracking-widest text-[#B7FF45]">
    TRENDING
  </p>

  <h2 className="mt-3 text-4xl font-bold">
    Popular <span className="text-[#B7FF45]">Items</span>
  </h2>

  {loading ? (
    <p className="mt-10 text-gray-400">Loading items...</p>
  ) : popularItems.length === 0 ? (
    <p className="mt-10 text-gray-400">No items available yet.</p>
  ) : (
    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
      {popularItems.map((item) => (
        <div
          key={item.id}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-[#25202D] transition-all duration-300 hover:-translate-y-2 hover:border-[#B7FF45] hover:shadow-[0_12px_35px_#B7FF4520]"
        >
          <div className="flex h-48 items-center justify-center bg-[#42145B] text-7xl transition-transform duration-500 group-hover:scale-110">
            {item.icon || '📦'}
          </div>

          <div className="p-5">
            <p className="text-sm text-[#B7FF45]">
              {item.category}
            </p>

            <h3 className="mt-2 text-xl font-bold">
              {item.name}
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Shared by {item.owner}
            </p>

            <p className={`mt-2 text-sm font-semibold ${
              item.availability === 'Available'
                ? 'text-[#B7FF45]'
                : 'text-red-400'
            }`}>
              {item.availability || 'Availability not set'}
            </p>

            <Link
              to={`/item/${item.id}`}
              className="mt-5 block w-full rounded-full bg-[#B7FF45] py-3 text-center font-bold text-[#1B1025] transition-transform duration-300 hover:scale-105"
            >
              View Details →
            </Link>
          </div>
        </div>
      ))}
    </div>
    
  )}
  <div className="mt-10 text-center">
  <Link
    to="/browse"
    className="inline-block rounded-full border border-[#B7FF45] px-8 py-3 font-semibold text-[#B7FF45] transition-all duration-300 hover:bg-[#B7FF45] hover:text-[#1B1025]"
  >
    View All Items →
  </Link>
</div>
  
</section>


      {/* How It Works Section */}
      <section id="how-it-works" className="px-10 py-20">

        <div className="text-center ">
          <p className="text-sm font-semibold tracking-widest text-[#B7FF45]">
            SIMPLE PROCESS
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            How BorrowLoop <span className="text-[#B7FF45]">Works</span>
          </h2>

          <p className="mt-3 text-gray-400">
            Sharing useful things has never been easier.
          </p>
        </div>

        <div className=" mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">

          {/* Step 1 */}
         <Link
  to="/browse"
  className="block rounded-2xl border border-white/10 bg-[#25202D] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#B7FF45]/50 hover:shadow-lg"
>
            <div className="text-5xl">🔍</div>
            <h3 className="mt-5 text-xl font-bold">01. Find an Item</h3>
            <p className="mt-3 text-gray-400">
              Explore items shared by people in your community.
            </p>
          </Link>

          {/* Step 2 */}
         <Link
  to="/browse"
  className="block rounded-2xl border border-white/10 bg-[#25202D] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#B7FF45]/50 hover:shadow-lg"
>
            <div className="text-5xl">📩</div>
            <h3 className="mt-5 text-xl font-bold">02. Send a Request</h3>
            <p className="mt-3 text-gray-400">
              Request the item and wait for the owner's approval.
            </p>
          </Link>

          {/* Step 3 */}
         <Link
  to="/my-requests"
  className="block rounded-2xl border border-white/10 bg-[#25202D] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#B7FF45]/50 hover:shadow-lg"
>
            <div className="text-5xl">🤝</div>
            <h3 className="mt-5 text-xl font-bold">03. Borrow & Return</h3>
            <p className="mt-3 text-gray-400">
              Enjoy using the item and return it responsibly.
            </p>
          </Link>

        </div>
      </section>

      {/* Why BorrowLoop Section */}
      <section className="px-10 py-20">

        <div className="text-center">
          <p className="font-semibold tracking-widest text-[#B7FF45]">
            WHY BORROWLOOP?
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Good for You. <span className="text-[#B7FF45]">Good for Everyone.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">

          <div className="group rounded-2xl border border-white/10 bg-[#25202D] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#B7FF45]/50 hover:shadow-lg">
            <div className="text-5xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">💸</div>
            <h3 className="mt-5 text-xl font-bold">Save Money</h3>
            <p className="mt-3 text-gray-400">
              Get access to things you need without buying everything.
            </p>
          </div>

          <div className="group rounded-2xl border border-white/10 bg-[#25202D] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#B7FF45]/50 hover:shadow-lg">
            <div className="text-5xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">🌱</div>
            <h3 className="mt-5 text-xl font-bold">Reduce Waste</h3>
            <p className="mt-3 text-gray-400">
              Give unused items a new purpose through sharing.
            </p>
          </div>

          <div className="group rounded-2xl border border-white/10 bg-[#25202D] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#B7FF45]/50 hover:shadow-lg">
            <div className="text-5xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">🤝</div>
            <h3 className="mt-5 text-xl font-bold">Build Community</h3>
            <p className="mt-3 text-gray-400">
              Connect with people and make sharing a habit.
            </p>
          </div>

        </div>
      </section>
          <Footer/>

    </>
  )
}

export default Home

