import React, { useContext } from 'react'
import { IoIosColorPalette } from "react-icons/io";
import ThemeContext from"../context/Themecontext"


const Button = () => {
  const {theme ,themes,dispatch}=useContext(ThemeContext)

  const switchTheme=()=>{
    dispatch({
      type:"SWITCH-THEME"
    })

    localStorage.setItem('theme_value',JSON.stringify(theme> 2 ? 0 : theme + 1))
  }
 
  return (
   <button onClick={switchTheme} className={`fixed left-5 bottom-12 hover:scale-120 cursor-pointer duration-200 text-2xl text-white  border-white border-4 rounded-2xl ${theme}`}>
  <IoIosColorPalette />
   </button>
  )
}

export default Button
 