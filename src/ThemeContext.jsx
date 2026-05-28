import { createContext, useState } from "react";

const themes = {
    light: {
        background: "#ffffff",
        color: "#111111",
    },
    dark: {
        background: "#1a1a2a",
        color: "#ffffff"

    }

};



export const ThemeContext = createContext();

export function ThemeProvider({children}) {

    const [currentTheme, setCurrentTheme] = useState("light");
    const toggleTheme = () => {
        setCurrentTheme(prev => prev === "light" ? "dark" : "light" 
    );

    };


 return (
    <ThemeContext.Provider value={{ currentTheme, toggleTheme, themes}}>

    {children}
    </ThemeContext.Provider>

 );


}
export default ThemeContext;






