import React, { useState } from 'react'
import { FaBars } from "react-icons/fa";
const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
     <header className='fixed top-0 w-full z-50'>
    <nav className="backdrop-blur-md bg-black/70 border-b border-white/10">
    <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
      <h1 className='text-2xl font-bold text-white tracking-wide'>Food
        <span className='text-orange-500'>Lab</span>
      </h1>
       <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90">
          {["Home","Menu","About","Contact"].map((item) =>(
        <li key={item}
        className='cursor-pointer hover:text-orange-400 transition'>
          {item}
        </li>
          ))}
          </ul>
        <button className='border border-orange-400 text-orange-500 px-4 py-2 rounded-lg 
        transition duration-300 hover:bg-orange-600 hover:text-white'>
           Order now
        </button>
        <button onClick={() => setOpen(!open)}
        className='md:hidden text-white text-2xl'>
          <FaBars />
        </button>
        {open && (
          <div className="md:hidden bg-black/90 px-6 pb-6">
            <ul className="flex flex-col gap-4 text-white text-sm">
              {["Home", "Menu", "About", "Contact"].map((item) => (
                <li key={item} className="hover:text-orange-400 transition">
                  {item}
                </li>
              ))}
              <button className="mt-4 bg-orange-500 px-4 py-2 rounded text-sm font-semibold">
                Order Now
              </button>
            </ul>
          </div>
        )}
        </div>
    </nav>

 </header>
  )
}

export default Navbar