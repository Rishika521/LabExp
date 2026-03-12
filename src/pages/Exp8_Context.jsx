import { createContext, useContext, useState } from "react";

// create context
const ThemeContext = createContext();

// child component 1
function Header() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="card">
      <h2>Theme: {theme}</h2>
    </div>
  );
}

// child component 2
function ToggleButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button className="btn" onClick={toggleTheme}>
      Switch to {theme === "Light" ? "Dark" : "Light"} Mode
    </button>
  );
}

function Exp8() {

  const [theme, setTheme] = useState("Light");

  const toggleTheme = () => {
    setTheme(theme === "Light" ? "Dark" : "Light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>

      <div className="card">

        <h2>React Context API Example</h2>

        <Header />

        <ToggleButton />

      </div>

    </ThemeContext.Provider>
  );
}

export default Exp8;
