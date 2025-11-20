import React from 'react'

function Navbar({ search, setSearch,cartCount  }) {
  return (
    <div className='sm:flex sm:justify-between sm:px-[5%] sm:py-5 sm:bg-[#315ad6] sm:text-white sm:items-center'>
      {/*Brand name*/}
      <div>
        <h1 className='font-bold'>A8V Shop</h1>
      </div>
      {/*searchinput & navlist*/}
      <div className='flex gap-x-25'>
        {/*searchinput*/}
        <div>
          <input type="text" name="" value={search} placeholder='🔍   Search products...' onChange={(e)=> setSearch(e.target.value)} className='border border-gray-400 px-10 py-1 w-[500px] rounded-xl'/>
        </div>
        {/*navlist*/}
        <div>
          <nav className='flex items-center'>
            <ul className='flex'>
              <li className='mx-5'><a href="#">About Us</a></li>
              <li className='mx-5'><a href="#">cart:({cartCount })</a></li>
              <li className='mx-5'><a href="#">Contact</a></li>
            </ul>
            <button className='bg-blue-500 px-5 py-1 rounded-2xl font-bold cursor-pointer'>Login</button>
          </nav>
        </div>
      </div>
    </div>
  )
}

export default Navbar