import { useContext } from "react"
import { ThemeContext } from "./ThemeContext.jsx"

 function  ThemeSwitcher() {


    const {currentTheme, toggleTheme} = useContext(ThemeContext);


  return(

  <button onClick={toggleTheme}>
    {currentTheme === "dark" ? " ☀️ Light Mode"  : "🌙 Dark Mode"}
  </button>

  );


 }
 export default ThemeSwitcher;