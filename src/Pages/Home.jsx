
import React, { useState, useEffect } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { getAllItemsApi } from '../services/apiService'
import { Link } from 'react-router-dom'
import {
  FaUserGraduate,
  FaMusic,
  FaLeaf,
  FaQuoteLeft
} from 'react-icons/fa'

function Home() {

  const [popularItems, setPopularItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPopularItems = async () => {
      try {
        const response = await getAllItemsApi()
        setPopularItems(response.data.slice(0, 3))
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchPopularItems()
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

  const categories = [
    { name: 'Electronics', icon: '💻', color: 'bg-[#DDF2EF]' },
    { name: 'Books', icon: '📚', color: 'bg-[#F0F4C9]' },
    { name: 'Gaming', icon: '🎮', color: 'bg-[#FCE5DF]' },
    { name: 'Tools', icon: '🛠️', color: 'bg-[#E2F2F8]' }
  ]

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="overflow-hidden bg-[#FDF2EE] px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div className="animate-hero-enter">
            <span className="inline-block rounded-full bg-white/70 px-5 py-2 text-sm font-bold tracking-wide text-[#204654]">
              ✦ BORROW • SHARE • REUSE
            </span>

            <h1 className="mt-7 text-5xl font-extrabold leading-tight text-[#26363A] md:text-7xl">
              Borrow More.
              <span className="block text-[#F85B4A]">Buy Less.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-[#35545A]">
              Why buy things you'll only use once? Borrow what you need,
              share what you have, and make sharing the new normal.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/browse"
                className="rounded-full bg-[#F85B4A] px-8 py-4 font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-95"
              >
                Explore Items →
              </Link>

              <Link
                to="/upload"
                className="rounded-full border-2 border-[#204654] px-8 py-4 font-bold text-[#204654] transition-all duration-300 hover:-translate-y-1 hover:bg-[#204654] hover:text-white"
              >
                Start Lending
              </Link>
            </div>
          </div>

          <div className="animate-hero-enter-delay flex items-center justify-center">
           <img
  src="/borrowloop-animation.svg"
  alt="Shopping and sharing illustration"
  className="animate-hero-float h-auto w-full max-w-[580px]"
/>
          </div>

        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-white px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-bold tracking-widest text-[#F85B4A]">
            EXPLORE
          </p>

          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-[#26363A] md:text-4xl">
                What do you need today?
              </h2>

              <p className="mt-3 text-[#647477]">
                Find useful things shared by people around you.
              </p>
            </div>

            <Link
              to="/browse"
              className="font-bold text-[#204654] transition-colors hover:text-[#F85B4A]"
            >
              Explore all →
            </Link>
          </div>
<div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
  {categories.map((category) => (
    <Link
      key={category.name}
      to={`/browse?category=${encodeURIComponent(category.name)}`}
      className={`group flex items-center gap-2 rounded-2xl ${category.color} p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:gap-4 sm:p-5`}
    >
      <span className="shrink-0 text-3xl transition-transform duration-300 group-hover:scale-110 sm:text-4xl">
        {category.icon}
      </span>

      <span className="min-w-0 break-words text-sm font-bold leading-tight text-[#26363A] sm:text-base">
        {category.name}
      </span>
    </Link>
  ))}
</div>

        </div>
      </section>

      {/* Popular Items Section */}
      <section className="bg-[#F7F7E1] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-bold tracking-widest text-[#F85B4A]">
            TRENDING
          </p>

          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-extrabold text-[#26363A] md:text-4xl">
              Popular Items
            </h2>

            <Link
              to="/browse"
              className="font-bold text-[#204654] transition-colors hover:text-[#F85B4A]"
            >
              View all items →
            </Link>
          </div>

          {loading ? (
            <p className="mt-10 text-[#647477]">Loading items...</p>
          ) : popularItems.length === 0 ? (
            <p className="mt-10 text-[#647477]">No items available yet.</p>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
              {popularItems.map((item) => (
                <div
                  key={item.id}
                  className="group overflow-hidden rounded-2xl bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-52 items-center justify-center bg-[#DDF2EF] text-7xl transition-colors duration-300 group-hover:bg-[#C8EAE5]">
                    {item.icon || '📦'}
                  </div>

                  <div className="p-6">
                    <p className="text-sm font-semibold text-[#F85B4A]">
                      {item.category}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-[#26363A]">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm text-[#647477]">
                      Shared by {item.owner}
                    </p>

                    <p className={`mt-3 text-sm font-bold ${
                      item.availability === 'Available'
                        ? 'text-[#267B58]'
                        : 'text-[#F85B4A]'
                    }`}>
                      {item.availability || 'Availability not set'}
                    </p>

                    <Link
                      to={`/item/${item.id}`}
                      className="mt-5 block w-full rounded-full bg-[#204654] py-3 text-center font-bold text-white transition-all duration-300 hover:bg-[#F85B4A]"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-white px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="text-sm font-bold tracking-widest text-[#F85B4A]">
              SIMPLE PROCESS
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#26363A] md:text-4xl">
              How BorrowLoop Works
            </h2>

            <p className="mt-3 text-[#647477]">
              Sharing useful things has never been easier.
            </p>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">

            <Link to="/browse" className="group border-l-4 border-[#8FD6D3] pl-6 transition-all duration-300 hover:border-[#F85B4A]">
              <span className="text-5xl font-extrabold text-[#8FD6D3]">01</span>
              <h3 className="mt-5 text-xl font-bold text-[#26363A]">
                Find an Item
              </h3>
              <p className="mt-3 leading-7 text-[#647477]">
                Explore items shared by people in your community.
              </p>
            </Link>

            <Link to="/browse" className="group border-l-4 border-[#D6E85A] pl-6 transition-all duration-300 hover:border-[#F85B4A]">
              <span className="text-5xl font-extrabold text-[#B5C642]">02</span>
              <h3 className="mt-5 text-xl font-bold text-[#26363A]">
                Send a Request
              </h3>
              <p className="mt-3 leading-7 text-[#647477]">
                Request the item and wait for the owner's approval.
              </p>
            </Link>

            <Link to="/my-requests" className="group border-l-4 border-[#F85B4A] pl-6 transition-all duration-300 hover:border-[#204654]">
              <span className="text-5xl font-extrabold text-[#F85B4A]">03</span>
              <h3 className="mt-5 text-xl font-bold text-[#26363A]">
                Borrow & Return
              </h3>
              <p className="mt-3 leading-7 text-[#647477]">
                Enjoy using the item and return it responsibly.
              </p>
            </Link>

          </div>
        </div>
      </section>



{/* Community Stories */}
<section className="bg-[#F7FAF9] px-6 py-16 md:px-12 md:py-20">
  <div className="mx-auto max-w-7xl">

    {/* Heading */}
    <div className="mb-12 text-center">
      <p className="font-bold tracking-widest text-[#F85B4A]">
        THE BORROWLOOP COMMUNITY
      </p>

      <h2 className="mt-3 text-3xl font-extrabold text-[#26363A] md:text-4xl">
        Sharing Stories, <span className="text-[#F85B4A]">Building Connections.</span>
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-[#26363A]/70">
        A little sharing can make a big difference. See how borrowing
        and lending can make everyday life easier.
      </p>

    </div>

    {/* Story Cards */}
    <div className="grid gap-6 md:grid-cols-3">

      {/* Story 1 */}
      <div className="rounded-2xl border border-[#E5EEEC] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg">

        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DDF2EF] text-[#26363A]">
            <FaUserGraduate className="text-2xl" />
          </div>

          <div>
            <h3 className="font-bold text-[#26363A]">Ananya Nair</h3>
            <p className="text-sm text-gray-500">College Student</p>
          </div>
        </div>

        <FaQuoteLeft className="mt-7 text-2xl text-[#8FD6D3]" />

        <p className="mt-4 leading-7 text-[#26363A]/80">
          "I needed a camera for a college project. Borrowing one
          instead of buying it helped me save money."
        </p>

        <div className="mt-6 text-sm font-bold tracking-widest text-[#D6B92F]">
          ★★★★★
        </div>
      </div>

      {/* Story 2 */}
      <div className="rounded-2xl border border-[#E5EEEC] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg">

        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F0F4C9] text-[#26363A]">
            <FaMusic className="text-2xl" />
          </div>

          <div>
            <h3 className="font-bold text-[#26363A]">Rahul Menon</h3>
            <p className="text-sm text-gray-500">Music Enthusiast</p>
          </div>
        </div>

        <FaQuoteLeft className="mt-7 text-2xl text-[#8FD6D3]" />

        <p className="mt-4 leading-7 text-[#26363A]/80">
          "I had a guitar sitting unused at home. Sharing it gives
          someone else a chance to enjoy it."
        </p>

        <div className="mt-6 text-sm font-bold tracking-widest text-[#D6B92F]">
          ★★★★★
        </div>
      </div>

      {/* Story 3 */}
      <div className="rounded-2xl border border-[#E5EEEC] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg">

        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FCE5DF] text-[#26363A]">
            <FaLeaf className="text-2xl" />
          </div>

          <div>
            <h3 className="font-bold text-[#26363A]">Meera Thomas</h3>
            <p className="text-sm text-gray-500">Community Member</p>
          </div>
        </div>

        <FaQuoteLeft className="mt-7 text-2xl text-[#8FD6D3]" />

        <p className="mt-4 leading-7 text-[#26363A]/80">
          "Why buy something I'll only use once? Borrowing makes
          more sense and helps reduce waste."
        </p>

        <div className="mt-6 text-sm font-bold tracking-widest text-[#D6B92F]">
          ★★★★★
        </div>
      </div>

    </div>
  </div>
</section>



      {/* Why BorrowLoop Section */}
      <section className="bg-[#CFE3F3] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="font-bold tracking-widest text-[#204654]">
              WHY BORROWLOOP?
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#26363A] md:text-4xl">
              Good for You. Good for Everyone.
            </h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">

            <div className="text-center">
              <div className="text-5xl">💸</div>
              <h3 className="mt-5 text-xl font-bold text-[#26363A]">Save Money</h3>
              <p className="mt-3 leading-7 text-[#35545A]">
                Get access to things you need without buying everything.
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl">🌱</div>
              <h3 className="mt-5 text-xl font-bold text-[#26363A]">Reduce Waste</h3>
              <p className="mt-3 leading-7 text-[#35545A]">
                Give unused items a new purpose through sharing.
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl">🤝</div>
              <h3 className="mt-5 text-xl font-bold text-[#26363A]">Build Community</h3>
              <p className="mt-3 leading-7 text-[#35545A]">
                Connect with people and make sharing a habit.
              </p>
            </div>

          </div>
        </div>
      </section>

{/* Final Call to Action */}
<section className="bg-[#26363A] px-6 py-14 md:px-12 md:py-16">
  <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

    <div>
      <p className="mb-3 text-sm font-bold tracking-widest text-[#D6E85A]">
        BE PART OF THE COMMUNITY
      </p>

      <h2 className="text-3xl font-extrabold leading-tight text-white md:text-4xl">
        Have something useful?
        <br />
        <span className="text-[#D6E85A]">
          Someone might need it.
        </span>
      </h2>

      <p className="mt-4 max-w-xl leading-7 text-white/75">
        Share what you own, borrow what you need, and make better
        use of everyday things.
      </p>
    </div>

    <Link
      to="/upload"
      className="shrink-0 rounded-full bg-[#F85B4A] px-8 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#e94d3d]"
    >
      Upload an Item →
    </Link>

  </div>
</section>


      <Footer />
    </>
  )
}

export default Home
