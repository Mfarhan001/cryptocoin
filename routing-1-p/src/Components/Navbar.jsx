import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className=" w-full h-12 text-xl p-1 font-bold shadow ">
     <Link to ={"/"}>
      <h1 className=' text-2xl text-white'>CryptoTareker</h1>
     </Link>

    </nav>
  )
}

export default Navbar
