import { createContext, useReducer } from "react";
import { ThemeReducer } from "./ThemeReducer";

const Themecontext = createContext();

export const ThemeProvider = ({ children }) => {
  const initialState = {
    themes: [
      "bg-gradient-to-r from-slate-700 to-slate-900",
      "bg-gradient-to-r from-gray-800 via-blue-700 to-gray-900",
      "bg-gradient-to-r from-emerald-500 to-emerald-900",
      "bg-gradient-to-r from-teal-400 to-yellow-200",
    ],
    theme: parseInt(localStorage.getItem("theme_value")) || 0,
  };

  const [state, dispatch] = useReducer(ThemeReducer, initialState);

  return (
    <Themecontext.Provider value={{ ...state, dispatch }}>
      {children}
    </Themecontext.Provider>
  );
};

export default Themecontext;
