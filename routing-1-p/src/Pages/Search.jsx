import React, { useContext, useEffect } from 'react'
import Trendinglist from '../Components/Trendinglist'
import CoineContext from '../context/coine/Coinecontext'
import { searchCoins } from '../context/coine/CoinService'
import { useParams } from 'react-router-dom'

const Search = () => {

  const { searchedCoins: coins,dispatch } = useContext(CoineContext)


  const { searchQuery } = useParams()

const getSearchedCoin = async (query) => {
  const data = await searchCoins(query)
  dispatch({
    type: "SEARCH_COINS",
    payload: data
  })
}

useEffect(() => {
  if (searchQuery) {
    getSearchedCoin(searchQuery)   
  }
}, [searchQuery])





  if (!coins || coins?.length === 0) {
    return (
      <div className='w-full min-h-screen flex flex-col items-center justify-center'>
        <h1 className='w-10 h-10 border-l-2 rounded-full border-gray-400 border-t-gray-950 animate-spin' />
        <h1 className='text-center text-2xl text-white'>Searching......</h1>
      </div>
    )
  }




  return (
    <div className='p-8 h-full'>
      <h1 className='text-4xl text-white font-bold text-center p-5'>Search Results</h1>
      <Trendinglist coins={coins} />


    </div>
  )
}

export default Search
