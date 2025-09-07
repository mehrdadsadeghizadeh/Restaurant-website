import React, { useEffect, useState } from "react";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import { useRoutes } from "react-router-dom";
import routes from "./routes/routes";
import Loader from "./loader/Loader";
import { ProductProvider } from "./context/updateContOrders";
import BackgroundColor from "./components/backgroundColor/BackgroundColor";
import DeleteIconSwiperInDarkMode from "./components/DeleteIconSwiperInDarkMode/DeleteIconSwiperInDarkMode";
import DarkMode from "./components/DarkMode/DarkMode";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fakeDataFetch = () => {
      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
    };
    fakeDataFetch();
  }, []);

  const router = useRoutes(routes);

  return isLoading ? (
    <Loader />
  ) : (
    <>
      <DeleteIconSwiperInDarkMode />
      <BackgroundColor />
      <div className="app__theme">
        <DarkMode />
      </div>
      <ProductProvider>
        <Navbar />
        {router}
        <Footer />
      </ProductProvider>
    </>
  );
}
