import React from 'react'
import heroImg from "../assets/rthero.jpg"
const Hero = () => {
  return (
    <section className='min-h-[70vh] bg-cover bg-center flex justify-center items-center'
    style={{backgroundImage: `url(${heroImg})`}}>
        <div className='absolute inset-0 '></div>
        <div className='relative text-center text-white px-6 max-w-3x1'>
       <h1 className='text-4xl md:text-5xl text-orange-500 font-bold mb-4'>
             Discover your taste
        </h1>
         <h1 className="text-2xl md:text-3xl font-extrabold text-center leading-tight max-w-4xl">
          Taste the Best  
          <span className="text-orange-500">Food</span>  
           in Your City
        </h1>
        <p className='text-lg md:text-xl text-slate-200 mb-6'>
             Fresh ingredients, professional chefs, and unforgettable flavors —
          delivered straight to your table.
        </p>
         <button className="bg-orange-600 px-6 py-3 rounded-xl text-lg transition duration-300 
         hover:bg-orange-500 hover:scale-105">Explore Menu
        </button>
        </div>
    </section>
  )
}

export default Hero