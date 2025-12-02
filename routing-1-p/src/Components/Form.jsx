import React, { useContext, useState } from 'react'
import { searchCoins } from '../context/coine/CoinService'
import CoineContext from '../context/coine/Coinecontext'
import { useNavigate } from 'react-router-dom'

const Form = () => {
  const navigate = useNavigate()

  const { dispatch } = useContext(CoineContext)

  const [searchTerm, setSearchTerm] = useState("")

  const handleSearch = async (e) => {
    e.preventDefault()
    const data = await searchCoins(searchTerm)
    dispatch({
      type: "SEARCH_COINS",
      payload: data
    })

    navigate("/search/" + searchTerm)

  }

  return (
    <form onSubmit={handleSearch} className='mt-2 text-center p-8 ' >
     
<div
  class="flex items-center border w-full mb-2 focus-within:border-indigo-500 transition duration-300 pr-3 gap-2 bg-white border-gray-500/30 h-[46px] rounded-[5px] overflow-hidden"
>
  <input
  value={searchTerm} onChange={e => setSearchTerm(e.target.value)} 
    type="text"
    placeholder="Search for products"
    class="w-full h-full pl-4 outline-none  text-sm"
  />
  <svg
    xmlns="http://www.w3.org/2000/svg"
    x="0px"
    y="0px"
    width="22"
    height="22"
    viewBox="0 0 30 30"
    fill="#6B7280"
  >
    <path
      d="M 13 3 C 7.4889971 3 3 7.4889971 3 13 C 3 18.511003 7.4889971 23 13 23 C 15.396508 23 17.597385 22.148986 19.322266 20.736328 L 25.292969 26.707031 A 1.0001 1.0001 0 1 0 26.707031 25.292969 L 20.736328 19.322266 C 22.148986 17.597385 23 15.396508 23 13 C 23 7.4889971 18.511003 3 13 3 z M 13 5 C 17.430123 5 21 8.5698774 21 13 C 21 17.430123 17.430123 21 13 21 C 8.5698774 21 5 17.430123 5 13 C 5 8.5698774 8.5698774 5 13 5 z"
    ></path>
  </svg>
</div>

      {/* <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} type="text" className='text-white border border-gray-500 rounded-md w-full mb-2 p-2  outline-none ' placeholder='Search Crypto Here...' /> */}
      <button type='submit' className='p-2 bg-green-500 w-full text-white text-2xl rounded-md cursor-pointer font-bold hover:bg-green-600 '>Search</button>
    </form>
  )
}

export default Form
