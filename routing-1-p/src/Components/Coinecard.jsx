import React from 'react'
import { Link } from 'react-router-dom'

const Coinecard = ({ coin }) => {



    return (

        <Link to={`/singlecoin/${coin?.id || coin?. item?. id}`} className=' hover:scale-105 cursor-pointer hover:border-2 hover:border-white hover:shadow-2xl relative shadow-2xl flex space-x-8 border  border-gray-500 p-5 rounded-md'>
            <img
                className='h-22 rotate-x-15 -rotate-y-30 bg-white rounded-full border-white border-4 ' src={coin?.item?.large || coin?.large} alt="" />
            <div>
                <h1 className='text-white  text-3xl font-bold '>{coin?.item?.name || coin?.name}</h1>
                {/* <h1 className='text-white font-bold text-xl'>Price :₹ {coin?.item?.data?.price_change_percentage_24h?.aed.toFixed(1) || ""}</h1> */}
                <p className='text-white font-bold '>Symbol : {coin?.item?.symbol || coin?.symbol} </p>

            </div>
            <h1 className='bg-white p-1 text-sm absolute rounded-xl font-bold bottom-5 hover:bg-green-500 hover:text-white right-3'>Rank #{coin?.item?.market_cap_rank || coin?.market_cap_rank}</h1>
        </Link>
    )
}

export default Coinecard
