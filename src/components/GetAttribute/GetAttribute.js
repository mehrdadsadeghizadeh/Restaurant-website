import React, { useEffect, useState } from "react";

export default function GetAttribute() {
  const [theme, setTheme] = useState(localStorage.getItem("selectedTheme"));

  useEffect(() => {
    const observer = new MutationObserver((mutationsList) => {
      for (const mutation of mutationsList) {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "data-theme"
        ) {
          const newTheme = document.body.getAttribute("data-theme");
          setTheme(newTheme);
        }
      }
    });
    observer.observe(document.body, { attributes: true });
    return () => observer.disconnect();
  }, []);

  return theme
}
