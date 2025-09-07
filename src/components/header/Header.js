import React, { useEffect, useState } from "react";

import HeaderSlider from "./HeaderSlider";

import Typewriter from "typewriter-effect";

import { IoLogoGooglePlaystore } from "react-icons/io5";
import { MdDeliveryDining } from "react-icons/md";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import "./Header.css";

export default function Header() {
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
  return (
    <>
      <div className="header">  
        <div className="container">
          <div className="header-diffuseColor"></div>
          <div className="header-left">
            <div className="header-semicircle">
              <div className="header-semicircle__tomato"></div>
              <div className="header-semicircle__basil"></div>
            </div>
            {theme == "light" ? (
              <div className="header-food header__food___light"></div>
            ) : (
              <div className="header-food header__food___dark"></div>
            )}
            <div
              className="header-food__box"
              // style={{ left: theme == "dark" ? "25%" : "26%" }}
            >
              <div className="header-food__box__question"></div>
              <div className="header-food__box__btn">
                <button> نحوه ارسال سفارش </button>
                <div className="header-food__box__play">
                  <IoLogoGooglePlaystore className="header-food__box__play__icon" />
                </div>
              </div>
            </div>
          </div>
          <div className="header-right">
            <motion.div
              className="header-title"
              style={{ opacity: 0 }}
              variants={fadeIn("up", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              غذای عالی{" "}
              <img
                className="header-title__img"
                src="./images/home/header/4346aff3c53327ca00f529ad7fb2407a.png"
              />
              طعم عالی
            </motion.div>
            <motion.div
              className="header-slogan"
              style={{ opacity: 0 }}
              variants={fadeIn("up", 0.4)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <Typewriter
                onInit={(typewriter) => {
                  typewriter
                    .typeString("دریافت نشان برند برتر در پنج سال متوالی")
                    .start()
                    .pauseFor(2000)
                    .deleteAll()
                    .typeString("دریافت نشان واحد نمونه صنفی")
                    .start()
                    .pauseFor(2000)
                    .deleteAll()
                    .typeString("دریافت برند برتر اجلاس میزبانی ایرانی")
                    .start()
                    .pauseFor(2000)
                    .deleteAll()
                    .typeString("برند برتر رستوران محبوب ")
                    .start()
                    .pauseFor(2000)
                    .deleteAll();
                }}
                options={{
                  loop: true,
                }}
              ></Typewriter>
            </motion.div>
            <motion.div
              style={{ opacity: 0 }}
              className="header-buyFromUs"
              variants={fadeIn("up", 0.5)}
              initial="hidden"
              whileInView={"show"}
              viewport={{ once: true, amount: 0.7 }}
            >
              <img
                className="header-buyFromUs__img"
                src="./images/home/header/transparent-mr-roll-inn-breakfast-italian-cuisine-cuisine-rest-5edd9bec5c4257.0370564115915816763779.png"
              />
              <div className="header-buyFromUs__line"></div>
              <div className="header-buyFromUs__text">
                وقتی که داری بیش از حد آشپزی میکنی ، ما فقط یک کلیک باهات فاصله
                داریم!
              </div>
            </motion.div>
            <motion.div
              className="header-btn"
              style={{ opacity: 0 }}
              variants={fadeIn("up", 0.6)}
              initial="hidden"
              whileInView={"show"}
              viewport={{ once: true, amount: 0.7 }}
            >
              <button>
                <span> خدمات تحویل مواد غذایی </span>
                {theme == "light" ? (
                  <img
                    className="header-btn__img"
                    src="./images/home/header/f167fdc1ee2b41cf60fe5d3055a622cd.png"
                  />
                ) : (
                  <MdDeliveryDining className="header__Dining__icon" />
                )}
              </button>

              {/* <div className="header-food__box__btn header-food__box__btn__sm">
                <button>
                  {" "}
                  نحوه ارسال سفارش
                  <div className="header-food__box__play">
                    <IoLogoGooglePlaystore className="header-food__box__play__icon" />
                  </div>
                </button>
              </div> */}
            </motion.div>
            <div className="header-slider">
              <div className="header-slider__boxes">
                <Swiper
                  slidesPerView={4}
                  spaceBetween={30}
                  loop={true}
                  breakpoints={{
                    1200: {
                      slidesPerView: 4,
                    },
                    500: {
                      slidesPerView: 3,
                    },
                    300: {
                      // centeredSlides: true,
                      slidesPerView: 3,
                    },
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <motion.div
                      style={{ opacity: 0 }}
                      variants={fadeIn("up", 0.7)}
                      initial="hidden"
                      whileInView={"show"}
                      viewport={{ once: true, amount: 0.7 }}
                    >
                      <HeaderSlider
                        img={
                          "./images/home/header/kisspng-caesar-salad-buffet-bistro-food-salad-5abc165bda5350.6906541015222759318943.png"
                        }
                        name={"سالاد"}
                        star={4.5}
                        color={"green"}
                      />
                    </motion.div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <motion.div
                      style={{ opacity: 0 }}
                      variants={fadeIn("up", 0.8)}
                      initial="hidden"
                      whileInView={"show"}
                      viewport={{ once: true, amount: 0.7 }}
                    >
                      <HeaderSlider
                        img={
                          "./images/menu/rice/89999ec12a0cd92829db29fafe53b53b.png"
                        }
                        name={"برنج"}
                        star={4.8}
                        color={"pink"}
                      />
                    </motion.div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <motion.div
                      style={{ opacity: 0 }}
                      variants={fadeIn("up", 0.9)}
                      initial="hidden"
                      whileInView={"show"}
                      viewport={{ once: true, amount: 0.7 }}
                    >
                      <HeaderSlider
                        img={"./images/home/header/HomeDish.png"}
                        name={"جوجه"}
                        star={5}
                        color={"blue"}
                      />
                    </motion.div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <motion.div
                      style={{ opacity: 0 }}
                      variants={fadeIn("up", 1)}
                      initial="hidden"
                      whileInView={"show"}
                      viewport={{ once: true, amount: 0.7 }}
                    >
                      <HeaderSlider
                        img={
                          "./images/home/ChefsSuggestion/image-from-rawpixel-id-15098637-png.png"
                        }
                        name={"شکم پر"}
                        star={4.5}
                        color={"yellow"}
                      />
                    </motion.div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <HeaderSlider
                      img={
                        "./images/menu/fish/0f51e1cabd0704a3520f02439e1a0.png"
                      }
                      name={"ماهی"}
                      star={4.5}
                      color={"purple"}
                    />
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
