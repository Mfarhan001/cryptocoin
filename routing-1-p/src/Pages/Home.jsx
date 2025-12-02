import React, { use, useContext, useEffect } from 'react'
import Form from '../Components/Form'
import Trendinglist from '../Components/Trendinglist'
import CoineContext from '../context/coine/Coinecontext'
import { feachTrendingCoins } from '../context/coine/CoinService'

const Home = () => {


    const { trendingCoins: coins, dispatch } = useContext(CoineContext)

    const getTrendingCoind = async () => {
        const data = await feachTrendingCoins()
        dispatch({
            type: "TRENDING_COINS",
            payload: data
        })
    }

    useEffect(() => {

        getTrendingCoind()

    }, [])


    if (!coins || coins.length === 0) {
        return (
            <div className='w-full h-screen  p-8 flex items-center justify-center flex-col  '>
                <h1 className='h-10 w-10 rounded-full border-l-2 border-gray-400 border-t-gray-300 animate-spin mb-10  '></h1>
                <h1 className='text-center text-2xl text-white'>Loading......</h1>

            </div>
        )
    }

    return (
        <>
            <div className="p-8">

                <h1 className='text-4xl text-center  font-bold text-white' >Track Crypto Coins 24/7</h1>
                <h2 className='text-smp p-2  text-center  text-gray-300'>Get Crypto Coins Details 24 Hours At Instant</h2>
                <Form />
            </div>

            <h1 className='text-4xl text-white font-bold text-center p-5'>Trending Coins</h1>
            <Trendinglist coins={coins} />

        </>
    )
}

export default Home
