import { useState } from "react";
import styles from "./Modes.module.css";

const DarkLightModes = () => {
  const [theme, setTheme] = useState("Light");
  const handleClick = () => {
    theme === "Light" ? setTheme("Dark") : setTheme("Light");
  };
  return (
    <body className={theme === "Light" ? styles.lightMode : styles.darkMode}>
      <h1>{theme} Mode</h1>
      <button onClick={handleClick}>{theme} Mode</button>
    </body>
  );
};
export default DarkLightModes;
