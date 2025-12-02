import { useContext, useState } from 'react'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Footer from './Components/Footer'
import Themecontext from './context/Themecontext'
import Button from './Components/Button'
import Search from './Pages/Search'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CoineProvider } from './context/coine/Coinecontext'
import SingleCoin from './Pages/SingleCoin'




function App() {
  const { theme, themes } = useContext(Themecontext)

  return (
    
    <BrowserRouter>
    
      <CoineProvider>
        <div className={` w-full  ${themes[theme]}`}>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/search/:searchQuery' element={<Search />} />
            <Route path='/singlecoin/:coinid' element={<SingleCoin />} />


          </Routes>

          <Footer />
          <Button />
        </div>
      </CoineProvider>
    </BrowserRouter>

  )
}

export default App
