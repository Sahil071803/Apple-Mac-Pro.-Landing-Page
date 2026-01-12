import React from 'react'

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-30 backdrop-blur-md bg-white/70">
      <div className="mx-auto max-w-7xl px-10">
        <div className="flex h-16 items-center justify-between">

          {/* Apple Logo */}
          <div className="text-xl font-semibold tracking-tight text-black">
            
          </div>

          {/* Center Nav Links */}
          <ul className="flex items-center gap-10 text-[15px] font-medium text-black">
            {[
              'Store',
              'Mac',
              'iPad',
              'iPhone',
              'Watch',
              'AirPods',
              'Support',
            ].map((item) => (
              <li
                key={item}
                className="
                  relative
                  cursor-pointer
                  opacity-80
                  transition-all
                  duration-300
                  hover:text-[#0071e3]
                  hover:opacity-100
                  after:absolute
                  after:left-1/2
                  after:-bottom-2
                  after:h-[2px]
                  after:w-0
                  after:-translate-x-1/2
                  after:bg-[#0071e3]
                  after:transition-all
                  after:duration-300
                  hover:after:w-full
                "
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            {/* Search Bracket */}
            <div className="
              flex
              items-center
              gap-2
              px-4
              h-9
              rounded-full
              border
              border-black/30
              text-sm
              text-black
              opacity-80
              transition
              duration-300
              hover:opacity-100
              hover:border-black/60
            ">
              <i className="ri-search-line text-base" />
              <span className="select-none">Search here…</span>
            </div>

            {/* Shopping Bag */}
            <i className="
              ri-shopping-bag-line
              cursor-pointer
              text-lg
              opacity-80
              transition
              duration-300
              hover:text-[#0071e3]
            " />

          </div>

        </div>
      </div>
    </nav>
  )
}

export default Navbar

