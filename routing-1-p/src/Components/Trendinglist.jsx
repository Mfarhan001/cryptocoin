import React, { useContext } from 'react'
import Coinecard from './Coinecard'
import CoineContext from '../context/coine/Coinecontext'

const Trendinglist = ({ coins }) => {



  return (
    <div className="p-8  grid grid-cols-1 md:grid-cols-2 gap-6 shadow-2xl  ">
      {

        coins.map(coin => <Coinecard key={coin?.item?.id || coin?.id} coin={coin} />)
      }


    </div>
  )
}

export default Trendinglist
