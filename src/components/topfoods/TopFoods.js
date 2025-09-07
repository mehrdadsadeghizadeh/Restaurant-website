import React from "react";

import TopFoodsBoxes from "./TopFoodsBoxes";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";

// import ReactCurvedText from "react-curved-text";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import "./TopFoods.css";
import { Link } from "react-router-dom";

export default function TopFoods() {
  return (
    <>
      <div className="TopFoods">
        <div className="container">
          <div className="TopFoods-item">
            {" "}
            <motion.div
              className="TopFoods-text"
              style={{ opacity: 0 }}
              variants={fadeIn("left", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <div className="TopFoods-text__header">
                غذای ما از تازه ترین مواد تشکیل شده است که نتیجه آن غذای سالم تر
                با ظاهری تازه و البته تضمین <span> طعم عالی </span> است.
              </div>
              <div className="TopFoods-text__body">
                <img src="./images/home/topfoods/a87896a1b2bb07e9bbc668ff4dedd791.png" />
                <p>
                  هر چی حوس کردی اینجا هست از غذای ایرانی بگیر تا خارجی ، فقط
                  کافیه به منوی ما یه سر بزنی!
                </p>
              </div>
              <Link to={"/menu"}>
                <div className="TopFoods-text__footer">
                  <button> رفتن به منو </button>
                </div>
              </Link>
            </motion.div>
            <motion.div
              className="TopFoods-slider"
              style={{ opacity: 0 }}
              variants={fadeIn("right", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <div className="TopFoods-slider__boxs">
                <Swiper
                  effect={"cards"}
                  grabCursor={true}
                  modules={[EffectCards]}
                  className="mySwiper"
                >
                  <SwiperSlide className="TopFoods-swiper__box">
                    <TopFoodsBoxes
                      chefImg={
                        "./images/home/topfoods/kisspng-chef-s-uniform-marmite-kitchen-profession-cooking-5acccd26654870.7817170315233713024149.png"
                      }
                      foodImg={
                        "./images/home/topfoods/778b500c073785a5fd74cc6c032b4fca.png"
                      }
                      star={5}
                      text={" لذیذ ترین غذای ما را بچشید "}
                    />
                  </SwiperSlide>
                  <SwiperSlide className="TopFoods-swiper__box">
                    <TopFoodsBoxes
                      chefImg={
                        "./images/home/topfoods/62d49b1f7115f00d81f4100e377827aa.png"
                      }
                      foodImg={
                        "./images/home/topfoods/281465da42e6b432b0a2d8d253463987.png"
                      }
                      star={5}
                      text={" لذیذ ترین غذای ما را بچشید "}
                    />
                  </SwiperSlide>
                  <SwiperSlide className="TopFoods-swiper__box">
                    <TopFoodsBoxes
                      chefImg={
                        "./images/home/topfoods/kisspng-chef-s-uniform-celebrity-chef-chief-cook-5b26d2e93a8897.7750484815292710172398.png"
                      }
                      foodImg={
                        "./images/home/topfoods/4465cd3220acf705ecbd3967c3e2a594.png"
                      }
                      star={5}
                      text={" لذیذ ترین غذای ما را بچشید "}
                    />
                  </SwiperSlide>
                  <SwiperSlide className="TopFoods-swiper__box">
                    <TopFoodsBoxes
                      chefImg={
                        "./images/home/topfoods/fc2384e8d4b9cf6d01007f90da9c1b35.png"
                      }
                      foodImg={
                        "./images/home/topfoods/17ea77d899819135a22535d12280ff78.png"
                      }
                      star={4.9}
                      text={" لذیذ ترین غذای ما را بچشید "}
                    />
                  </SwiperSlide>
                  <SwiperSlide className="TopFoods-swiper__box">
                    <TopFoodsBoxes
                      chefImg={
                        "./images/home/topfoods/kisspng-chef-s-uniform-celebrity-chef-cook-5ae38cfc0be2a6.9272314215248622040487.png"
                      }
                      foodImg={
                        "./images/home/topfoods/281465da42e6b432b0a2d8d253463987.png"
                      }
                      star={4.9}
                      text={" لذیذ ترین غذای ما را بچشید "}
                    />
                  </SwiperSlide>
                  <SwiperSlide className="TopFoods-swiper__box">
                    <TopFoodsBoxes
                      chefImg={
                        "./images/home/topfoods/296b033cb7d7294a6a27ee248fafe3d8.png"
                      }
                      foodImg={"./images/home/topfoods/awieepg32.png"}
                      star={4.9}
                      text={" لذیذ ترین غذای ما را بچشید "}
                    />
                  </SwiperSlide>
                  <SwiperSlide className="TopFoods-swiper__box">
                    <TopFoodsBoxes
                      chefImg={
                        "./images/home/topfoods/transparent-cook-chefs-uniform-chief-cook-chef-uniform-5d71e650d406b7.8722430915677456168685.png"
                      }
                      foodImg={"./images/home/topfoods/a69ylvuv3.png"}
                      star={4.8}
                      text={" لذیذ ترین غذای ما را بچشید "}
                    />
                  </SwiperSlide>
                </Swiper>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="TopFoods__right__Strawberries"></div>
        <div className="TopFoods__left__leaf"></div>
        <div className="TopFoods__left__leaf2"></div>
      </div>
    </>
  );
}
