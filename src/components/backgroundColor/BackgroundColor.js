import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function BackgroundColor() {
  const [theme, setTheme] = useState();
  const location = useLocation();
  const isInproductPage = location.pathname.startsWith("/product/");
  const isInCartPage = location.pathname == "/cart";
  const isInTablereservationPage = location.pathname == "/tablereservation";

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

  if (theme == "dark") document.body.style.backgroundColor = " #1a3e3eff";
  else if (isInproductPage || isInCartPage || isInTablereservationPage)
    document.body.style.backgroundColor = "#f8f9f9";
  else document.body.style.backgroundColor = "#ffffffff";

  useEffect(() => {
    if (theme == "light") {
      if (isInproductPage || isInCartPage || isInTablereservationPage)
        document.body.style.backgroundColor = "#f8f9f9";
    }
  }, [location]);
}
