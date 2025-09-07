import React, { useEffect, useState } from "react";
import { TiWeatherSunny } from "react-icons/ti";
import { IoMoonOutline } from "react-icons/io5";
import "./DarkMode.css";

export default function DarkMode() {
  const [theme, setTheme] = useState(false);

  const setDarkMode = () => {
    document.querySelector("body").setAttribute("data-theme", "dark");
    localStorage.setItem("selectedTheme", "dark");
  };

  const setLightMode = () => {
    document.querySelector("body").setAttribute("data-theme", "light");
    localStorage.setItem("selectedTheme", "light");
  };
  const toggleTheme = () => {
    setTheme(!theme);
    if (theme) setLightMode();
    else setDarkMode();
  };

  const getThemeFromLocalStorege = localStorage.getItem("selectedTheme");
  useEffect(() => {
    if (getThemeFromLocalStorege === "dark") {
      setDarkMode();
      setTheme(true);
    }
  }, []);

  return (
    <>
      <div className="nav-icon__sun theme" onClick={toggleTheme}>
        <div className="icons-theme">
          {!theme ? (
            <TiWeatherSunny className="" />
          ) : (
            <IoMoonOutline className="nav-icon__moon" />
          )}
        </div>
      </div>
    </>
  );
}
