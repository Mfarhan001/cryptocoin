import { children, useReducer } from "react";
import { createContext } from "react";
import CoinReducer from "./CoineReducer";


const CoineContext = createContext()

export const CoineProvider = ({ children }) => {

    const intialState = {
        trendingCoins: null,
        searchedCoins: null,
        coin:null




    }

    const [state, dispatch] = useReducer(CoinReducer, intialState)


    return (
        <CoineContext.Provider value={{ ...state, dispatch }}>
            {children}
        </CoineContext.Provider>
    )
}





export default CoineContext




// https://api.coingecko.com/api/v3/coins/${id}