import React, { useContext, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import CoineContext from '../context/coine/Coinecontext'
import { fetchCoin } from '../context/coine/CoinService'
import { IoLogoGithub } from "react-icons/io"
import { FaGlobe } from 'react-icons/fa'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { TrendingUp, TrendingDown, DollarSign, Activity, Users } from 'lucide-react'

const SingleCoin = () => {
  const { coinid } = useParams()
  const { coin, dispatch } = useContext(CoineContext)

  const getCoin = async (id) => {
    const data = await fetchCoin(id)
    dispatch({
      type: "GET_COIN",
      payload: data
    })
  }

  useEffect(() => {
    getCoin(coinid)
  }, [coinid])

  console.log(coin)

  if (!coin) {
    return (
      <div className='w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900'>
        <h1 className='w-10 h-10 border-l-2 rounded-full border-gray-400 border-t-gray-950 animate-spin' />
        <h1 className='text-center text-xl md:text-2xl text-white mt-4'>loading single coin...</h1>
      </div>
    )
  }

  // Price change data for charts
  const priceChangeData = [
    {
      timeframe: '1h',
      change: coin?.market_data?.price_change_percentage_1h_in_currency?.usd || 0
    },
    {
      timeframe: '24h',
      change: coin?.market_data?.price_change_percentage_24h || 0
    },
    {
      timeframe: '7d',
      change: coin?.market_data?.price_change_percentage_7d || 0
    },
    {
      timeframe: '14d',
      change: coin?.market_data?.price_change_percentage_14d || 0
    },
    {
      timeframe: '30d',
      change: coin?.market_data?.price_change_percentage_30d || 0
    }
  ]

  // Generate mock price history based on percentage changes
  const generatePriceHistory = () => {
    const currentPrice = coin?.market_data?.current_price?.usd || 0
    const history = []
    const days = ['30d', '24d', '18d', '12d', '6d', 'Now']

    days.forEach((day, index) => {
      const variation = (Math.random() - 0.5) * 0.3
      const price = currentPrice * (1 + variation)
      history.push({
        date: day,
        price: parseFloat(price.toFixed(6))
      })
    })

    return history
  }

  const priceHistory = generatePriceHistory()

  const StatCard = ({ icon: Icon, label, value, change, trend }) => (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg md:rounded-xl p-3 md:p-4 border border-slate-700 hover:border-blue-500 transition-all">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1 md:gap-2">
          <Icon className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
          <span className="text-slate-400 text-xs md:text-sm">{label}</span>
        </div>
        {change && (
          <span className={`text-xs md:text-sm flex items-center gap-1 ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
            {trend === 'up' ? <TrendingUp className="w-3 h-3 md:w-4 md:h-4" /> : <TrendingDown className="w-3 h-3 md:w-4 md:h-4" />}
            {change}%
          </span>
        )}
      </div>
      <div className="text-base md:text-xl font-bold text-white truncate">{value}</div>
    </div>
  )

  return (
    <>
      <div className='w-full min-h-screen p-3 sm:p-4 md:p-6 lg:p-8 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900'>

        {/* Header Section */}
        <div className='border border-slate-700 rounded-lg md:rounded-xl p-3 md:p-4 hover:border-white  lg:p-5 flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-5 relative w-full mb-4 md:mb-8 bg-slate-800/50'>
          <img
            className='h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 lg:h-32 lg:w-32 bg-white rounded-full border-white border-2 md:border-4 flex-shrink-0'
            src={coin?.image?.large}
            alt={coin?.name}
          />

          <div className='flex flex-col items-center md:items-start text-center md:text-left flex-1 w-full md:w-auto'>
            <h1 className='text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-1 md:mb-2'>{coin?.name}</h1>
            <h1 className='text-white font-bold text-base sm:text-lg md:text-xl mb-1'>
              Price: ₹{coin?.market_data?.current_price?.inr?.toLocaleString()}
            </h1>
            <p className='text-white text-sm sm:text-base md:text-lg font-bold mb-2'>
              Symbol: {coin?.symbol?.toUpperCase()}
            </p>
            <p className='text-white text-xs sm:text-sm font-normal line-clamp-2 md:line-clamp-3 max-w-full md:max-w-2xl'>
              {coin?.description?.en}
            </p>
          </div>

          <div className='w-full md:w-auto flex flex-col sm:flex-row items-center justify-center gap-2 mt-3 md:mt-0'>
            <a
              href={coin?.links?.homepage[0]}
              target='_blank'
              rel='noopener noreferrer'
              className='px-3 md:px-4 py-2 text-xs sm:text-sm w-full sm:w-auto rounded-lg md:rounded-2xl text-white bg-green-500 hover:bg-green-700 flex items-center justify-center gap-2 font-semibold transition-colors'
            >
              <FaGlobe className="w-4 h-4" /> Website
            </a>
            <a
              href={coin?.links?.repos_url?.github[0]}
              target='_blank'
              rel='noopener noreferrer'
              className='px-3 md:px-4 py-2 text-xs sm:text-sm w-full sm:w-auto rounded-lg md:rounded-2xl text-white bg-pink-600 hover:bg-pink-700 flex items-center justify-center gap-2 font-semibold transition-colors'
            >
              <IoLogoGithub className="w-4 h-4" /> Github
            </a>
          </div>

          <h1 className='bg-white px-2 py-1 text-xs sm:text-sm absolute rounded-lg md:rounded-xl font-bold top-2 right-2 md:-top-3 md:-right-3 hover:bg-green-500 hover:text-white transition-colors'>
            Rank #{coin?.market_cap_rank}
          </h1>
        </div>

        {/* Key Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-6">
          <StatCard
            icon={DollarSign}
            label="Market Cap"
            value={`$${(coin?.market_data?.market_cap?.usd / 1000000).toFixed(2)}M`}
            change={coin?.market_data?.market_cap_change_percentage_24h?.toFixed(2)}
            trend={coin?.market_data?.market_cap_change_percentage_24h > 0 ? 'up' : 'down'}
          />
          <StatCard
            icon={Activity}
            label="24h Volume"
            value={`$${(coin?.market_data?.total_volume?.usd / 1000000).toFixed(2)}M`}
          />
          <StatCard
            icon={Users}
            label="Watchlist"
            value={coin?.watchlist_portfolio_users?.toLocaleString() || 'N/A'}
          />
        </div>

        {/* Price Chart */}
        <div className="bg-slate-800 rounded-lg md:rounded-2xl p-3 md:p-4 lg:p-6 mb-4 md:mb-6 border border-slate-700">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 text-left">Price Trend</h2>
          <ResponsiveContainer width="100%" height={250} className="sm:hidden">
            <LineChart data={priceHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 10 }} />
              <YAxis stroke="#94a3b8" tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px', fontSize: '12px' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Line type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
          <ResponsiveContainer width="100%" height={300} className="hidden sm:block">
            <LineChart data={priceHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Line type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Price Changes Bar Chart */}
        <div className="bg-slate-800 rounded-lg md:rounded-2xl p-3 md:p-4 lg:p-6 mb-4 md:mb-6 border border-slate-700">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 text-left">Price Changes</h2>
          <ResponsiveContainer width="100%" height={200} className="sm:hidden">
            <BarChart data={priceChangeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="timeframe" stroke="#94a3b8" tick={{ fontSize: 10 }} />
              <YAxis stroke="#94a3b8" tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px', fontSize: '12px' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Bar dataKey="change" radius={[4, 4, 0, 0]}>
                {priceChangeData.map((entry, index) => (
                  <Bar
                    key={`bar-${index}`}
                    dataKey="change"
                    fill={entry.change >= 0 ? '#10b981' : '#ef4444'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <ResponsiveContainer width="100%" height={250} className="hidden sm:block">
            <BarChart data={priceChangeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="timeframe" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Bar dataKey="change" radius={[8, 8, 0, 0]}>
                {priceChangeData.map((entry, index) => (
                  <Bar
                    key={`bar-${index}`}
                    dataKey="change"
                    fill={entry.change >= 0 ? '#10b981' : '#ef4444'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ATH & ATL Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-6">
          <div className="bg-green-900/20 border border-green-700 rounded-lg md:rounded-xl p-4 md:p-6">
            <div className="flex items-center gap-2 mb-2 md:mb-3">
              <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-green-400" />
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-white">All-Time High</h3>
            </div>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-green-400 mb-1 md:mb-2">
              ${coin?.market_data?.ath?.usd?.toFixed(4)}
            </div>
            <div className="text-red-400 text-sm sm:text-base md:text-lg mb-1">
              {coin?.market_data?.ath_change_percentage?.usd?.toFixed(2)}% from ATH
            </div>
            <div className="text-slate-400 text-xs sm:text-sm">
              {new Date(coin?.market_data?.ath_date?.usd).toLocaleDateString()}
            </div>
          </div>

          <div className="bg-red-900/20 border border-red-700 rounded-lg md:rounded-xl p-4 md:p-6">
            <div className="flex items-center gap-2 mb-2 md:mb-3">
              <TrendingDown className="w-5 h-5 md:w-6 md:h-6 text-red-400" />
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-white">All-Time Low</h3>
            </div>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-red-400 mb-1 md:mb-2">
              ${coin?.market_data?.atl?.usd?.toFixed(4)}
            </div>
            <div className="text-green-400 text-sm sm:text-base md:text-lg mb-1">
              +{coin?.market_data?.atl_change_percentage?.usd?.toFixed(2)}% from ATL
            </div>
            <div className="text-slate-400 text-xs sm:text-sm">
              {new Date(coin?.market_data?.atl_date?.usd).toLocaleDateString()}
            </div>
          </div>
        </div>

        {/* Supply Info */}
        {coin?.market_data?.circulating_supply && (
          <div className="bg-slate-800 rounded-lg md:rounded-2xl p-4 md:p-6 border border-slate-700">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 text-left">Supply Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              <div className="text-left">
                <div className="text-slate-400 text-xs sm:text-sm mb-1 md:mb-2">Circulating Supply</div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-white truncate">
                  {(coin?.market_data?.circulating_supply / 1000000).toFixed(2)}M {coin?.symbol?.toUpperCase()}
                </div>
                {coin?.market_data?.max_supply && (
                  <div className="text-xs sm:text-sm text-slate-400 mt-1">
                    {((coin?.market_data?.circulating_supply / coin?.market_data?.max_supply) * 100).toFixed(1)}% of max
                  </div>
                )}
              </div>
              <div className="text-left">
                <div className="text-slate-400 text-xs sm:text-sm mb-1 md:mb-2">Total Supply</div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-white truncate">
                  {coin?.market_data?.total_supply ? (coin?.market_data?.total_supply / 1000000).toFixed(2) + 'M' : 'N/A'} {coin?.symbol?.toUpperCase()}
                </div>
              </div>
              <div className="text-left">
                <div className="text-slate-400 text-xs sm:text-sm mb-1 md:mb-2">Max Supply</div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-white truncate">
                  {coin?.market_data?.max_supply ? (coin?.market_data?.max_supply / 1000000).toFixed(2) + 'M' : '∞'} {coin?.symbol?.toUpperCase()}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            {coin?.market_data?.max_supply && (
              <div className="mt-4 md:mt-6">
                <div className="bg-slate-700 rounded-full h-2 md:h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all"
                    style={{ width: `${(coin?.market_data?.circulating_supply / coin?.market_data?.max_supply) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Categories */}
        {coin?.categories && coin?.categories.length > 0 && (
          <div className="mt-4 md:mt-6 flex flex-wrap gap-2 justify-center">
            {coin?.categories.map((cat, idx) => (
              <span key={idx} className="bg-blue-600/20 border border-blue-500 px-2 sm:px-3 md:px-4 py-1 md:py-2 rounded-full text-blue-300 text-xs sm:text-sm">
                {cat}
              </span>
            ))}
          </div>
        )}

      </div>
    </>
  )
}

export default SingleCoin