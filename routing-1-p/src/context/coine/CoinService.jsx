

//  Fetch  Trending Coins

export const feachTrendingCoins = async () => {
    const response = await fetch('https://api.coingecko.com/api/v3/search/trending')
    const data = await response.json()
    return data.coins



}

// Search coin

export const searchCoins = async (searchTerm) => {
    const response = await fetch(`https://api.coingecko.com/api/v3/search?query=${searchTerm}`)
    const data = await response.json()
    return data.coins



}


// Fetch Single Coin


export const fetchCoin = async (id) => {
    const response = await fetch(` https://api.coingecko.com/api/v3/coins/${id}`)
    const data = await response.json()
    return data
}