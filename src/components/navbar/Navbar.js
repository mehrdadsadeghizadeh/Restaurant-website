import React, { useEffect, useRef, useContext, useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

import { FaCartShopping } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { PiLineVerticalThin } from "react-icons/pi";
import { AiFillHome } from "react-icons/ai";
import { MdRestaurantMenu } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { MdTableBar } from "react-icons/md";

import "./Navbar.css";

import { ProductContext } from "./../../context/updateContOrders";
import useWindowSize from "../../hooks/useWindowSize";
import DarkMode from "../DarkMode/DarkMode";
import GetAttribute from "../GetAttribute/GetAttribute";

export default function Navbar() {
  const theme = GetAttribute();
  const navBar = useRef();
  const navItems = useRef();
  const navLogin = useRef();
  const navBrandImg = useRef();
  const navBrandText = useRef();
  const location = useLocation();
  const isInproductpage = location.pathname.startsWith("/product/");
  const isInCartPage = location.pathname == "/cart";

  const { productCount } = useContext(ProductContext);

  const size = useWindowSize();
  const shouldHide =
    size.width < 600 && location.pathname === "/tablereservation";

  useEffect(() => {
    document.documentElement.scrollTop = 0;
  }, [location.pathname]);

  useEffect(() => {
    document.addEventListener("scroll", scrollHandler);
    function scrollHandler() {
      if (document.documentElement.scrollTop > 60) {
        navBar.current.style.position = "fixed";
        navBar.current.style.backgroundColor = "var(--background-box)";
        navItems.current.style.padding = "17px 0";
        navBar.current.style.borderBottom = "1px solid var(--borderNav-color)";
        navLogin.current.style.color = "var(--border-navbar)";
        navItems.current.style.marginTop = "0";
        navItems.current.style.borderBottom = "none";
      } else {
        navBar.current.style.position = "absolute";
        navItems.current.style.padding = "32px 0";
        navBar.current.style.backgroundColor = "transparent";
        navBar.current.style.borderBottom = "";
        navLogin.current.style.color = "";
        navItems.current.style.marginTop = "0";
      }
      if (location.pathname != "/") {
        navLogin.current.style.color = "var(--border-navbar)";
      }
      if (
        (isInCartPage || isInproductpage) &&
        document.documentElement.scrollTop > 60
      ) {
        // navItems.current.style.marginTop = "-3px";
        // navItems.current.style.borderBottom = "1px solid var(--borderNav2-color)";
        if (navBrandImg.current)
          if (navBrandText.current) {
            // navBrandImg.current.style.marginTop = "0px";
            // navBrandText.current.style.marginTop = "6px";
          }

        navItems.current.style.borderRadius = "0";
      }
      if (
        (isInCartPage || isInproductpage) &&
        document.documentElement.scrollTop < 60
      ) {
        navItems.current.style.padding = "15px 18px";
        navItems.current.style.marginTop = "20px";
        navItems.current.style.borderBottom = "none";
        navItems.current.style.borderRadius = "30px";

        // if (navBrandImg.current) navBrandImg.current.style.marginTop = "-10px";
        // if (navBrandText.current)
        //   navBrandText.current.style.marginBottom = "-10px";
      }
    }
    if (size.width < 600) {
    }
    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  });

  useEffect(() => {
    if (location.pathname == "/login" || location.pathname == "/signup") {
      navBar.current.style.display = "none";
    } else {
      navBar.current.style.display = "block";
    }
    if (location.pathname != "/") {
      navLogin.current.style.color = "var(--border-navbar)";
    } else {
      navLogin.current.style.color = "";
    }
    if (isInproductpage || isInCartPage) {
      navBar.current.style.paddingLeft = "0";
      navItems.current.style.marginTop = "20px";
    } else {
      // navBar.current.style.paddingLeft = "28px";
      navItems.current.style.marginTop = "0";
      navItems.current.style.padding = "32px 0";
    }
  }, [location]);

  // delet border bottom in the cart page and product page
  useEffect(() => {
    const navElement = document.body.getElementsByClassName("nav");
    if ((size.width < 600 && isInproductpage) || isInCartPage) {
      for (let i = 0; i < navElement.length; i++) {
        navElement[0].classList.remove("activ-borderNav");
        navElement[i].classList.add("remove-borderNav");
      }
    } else {
      for (let i = 0; i < navElement.length; i++) {
        navElement[0].classList.remove("remove-borderNav");
        navElement[i].classList.add("activ-borderNav");
      }
    }
  });

  return (
    <>
      {theme == "dark" ? <div className="graident"></div> : ""}
      <nav style={{ display: shouldHide ? "none" : "block" }}>
        <div className="nav " ref={navBar}>
          <div className="container">
            <div
              className={`${
                isInproductpage || isInCartPage
                  ? "nav-items nav__productPage"
                  : "nav-items"
              }`}
              ref={navItems}
            >
              <div className="nav-item-right">
                <Link to={"/"} className="NavLink">
                  <div className="nav-brand">
                    {theme == "light" ? (
                      <img
                        ref={navBrandImg}
                        className=""
                        src="/images/brand/kisspng-logo-brand-font-food-product-5ba135c6507d76.6032541415372917183297.png"
                        alt="brand"
                      />
                    ) : (
                      <span ref={navBrandText}>Rachel </span>
                    )}
                  </div>
                </Link>
                <div className="nav-pages">
                  <Link
                    to="/"
                    className={`${
                      location.pathname == "/" ? "NavLink black" : "NavLink"
                    }`}
                  >
                    خانه{" "}
                  </Link>
                  <Link
                    to="/menu"
                    className={`${
                      location.pathname == "/menu" ? "NavLink black" : "NavLink"
                    }`}
                  >
                    {" "}
                    منو{" "}
                  </Link>
                  <Link
                    to={"/tablereservation"}
                    className={`${
                      location.pathname == "/tablereservation"
                        ? "NavLink black"
                        : "NavLink"
                    }`}
                  >
                    {" "}
                    رزرو میز{" "}
                  </Link>
                  <a> خدمات </a>
                </div>
              </div>
              <div className="nav-icons">
                <div className="nav-icon__search">
                  <div className="search-container">
                    <input
                      type="text"
                      name="search"
                      placeholder=" دنبال کدوم غذایی ؟"
                      className="search-input"
                    />
                    <a className="search-btn">
                      <IoSearch className="nav-icon__search" />
                    </a>
                  </div>
                </div>
                <div className="nav-DarkMode">
                  <DarkMode />
                </div>
                <div className="nav-icon__cart">
                  <Link to="/cart" className="NavLink">
                    <FaCartShopping className="nav-cartIcon" />
                    {productCount <= 0 ? (
                      ""
                    ) : (
                      <span className="nav-icon__cart___numberCart">
                        {productCount}
                      </span>
                    )}
                  </Link>
                </div>
              </div>
              <div className="nav-login">
                <Link to="/login" ref={navLogin} className={"NavLink"}>
                  {" "}
                  ورود <PiLineVerticalThin className="nav-login__icon" /> ثبت
                  نام{" "}
                </Link>
              </div>
            </div>
            <div className="NavbarInSmMode">
              <div className="NavbarInSmMode-items">
                <Link
                  className={`${
                    location.pathname == "/" ? "NavLink activ" : "NavLink"
                  }`}
                  to={"/"}
                >
                  <div className="NavbarInSmMode-item">
                    <AiFillHome className="NavbarInSmMode-item__icon" />
                    <span> خانه </span>
                  </div>
                </Link>
                <Link
                  className={`${
                    location.pathname == "/menu" ? "NavLink activ" : "NavLink"
                  }`}
                  to={"/menu"}
                >
                  <div className="NavbarInSmMode-item">
                    <MdRestaurantMenu className="NavbarInSmMode-item__icon" />
                    <span> منو </span>
                  </div>
                </Link>
                <Link
                  className={`${
                    location.pathname == "/cart" ? "NavLink activ" : "NavLink"
                  }`}
                  to={"/cart"}
                >
                  <div className="NavbarInSmMode-item">
                    <FaCartShopping className="NavbarInSmMode-item__icon" />
                    {productCount <= 0 ? (
                      ""
                    ) : (
                      <span className="nav-icon__cart___numberCart">
                        {productCount}
                      </span>
                    )}
                    <span> سبد خرید </span>
                  </div>
                </Link>
                <Link
                  className={`${
                    location.pathname == "/tablereservation"
                      ? "NavLink activ"
                      : "NavLink"
                  }`}
                  to={"/tablereservation"}
                >
                  <div className="NavbarInSmMode-item">
                    <MdTableBar className="NavbarInSmMode-item__icon tableBar" />
                    <span> رزرو میز </span>
                  </div>
                </Link>
                <Link
                  className={`${
                    location.pathname == "/login" ? "NavLink activ" : "NavLink"
                  }`}
                  to={"/login"}
                >
                  <div className="NavbarInSmMode-item">
                    <FaUser className="NavbarInSmMode-item__icon" />
                    <span> حساب کاربری </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
