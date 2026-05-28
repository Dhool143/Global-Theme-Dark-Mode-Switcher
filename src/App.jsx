import { useContext } from "react";
import {ThemeContext } from "./ThemeContext.jsx";
import ThemeSwitcher from "./ThemeSwitcher.jsx";

 function App() {
  const { currentTheme, themes} = useContext(ThemeContext);

  return (
 

<div className={currentTheme === "light" ? "dark-mode" : "light-mode"}>
<nav>
  <h2>My App</h2>
<ThemeSwitcher />

</nav>
  
 <main>
  <h1>Welcom Home</h1>
  <p>This my ThemeSwitcher App has light-mode and darka-mode</p>
  </main>
</div>


  );
}

export default App;
