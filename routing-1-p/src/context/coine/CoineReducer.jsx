import { feachTrendingCoins, searchCoins } from "./CoinService"

const CoinReducer =(state, action)=>{

    if(action.type === "TRENDING_COINS"){
        return{
            ...state,
        trendingCoins : action.payload  
        }
    }else if(action.type === "SEARCH_COINS"){
        return{
            ...state,
            searchedCoins: action.payload 
        }
    }else if (action.type==="GET_COIN"){
        return{
            ...state,
            coin:action.payload
        }
        
    }else{
        return state
    }


}


export default CoinReducer