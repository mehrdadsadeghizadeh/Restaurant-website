import React, { useState } from "react";
import productsList from "../../productsList";

import { FaRegEye } from "react-icons/fa";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css";

import { HiArrowUpCircle } from "react-icons/hi2";

import "./PopularFoodSlider.css";

const getRandomObject = (array) => {
  let i = array.length - 1;
  for (; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
};

export default function PopularFoodSlider() {
  const [popularFoods, setPopularFoods] = useState(() =>
    getRandomObject(productsList)
  );

  return (
    <motion.div
      className="product__PopularFoods"
      style={{ opacity: 0 }}
      variants={fadeIn("left", 0.9)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.7 }}
    >
      <span className="product__PopularFoods___title">غذاهای پرطرفدار</span>
      <div className="product__PopularFoods___boxs">
        <Swiper
          slidesPerView={3}
          spaceBetween={30}
          loop={true}
          breakpoints={{
            2280: {
              slidesPerView: 5,
            },
            1850: {
              slidesPerView: 4,
            },
            1498: {
              slidesPerView: 3,
            },
            600: {
              slidesPerView: 2,
            },
            0: {
              // centeredSlides: true,
              slidesPerView: 1,
            },
          }}
          navigation={true}
          modules={[Navigation]}
          className="mySwiper"
          id="ChefsSuggestion-swiper"
        >
          {popularFoods.map((pro) => (
            <SwiperSlide key={pro.id}>
              <div className="product__PopularFoods___box">
                <div className="product__PopularFoods___box___img">
                  <img src={pro.img} />
                </div>
                <div className="product__PopularFoods___box___informetinProduct">
                  <div>
                    <p className="product__PopularFoods___box___informetinProduct___name">
                      {pro.name}
                    </p>
                    <div className="product__PopularFoods___box___informetinProduct___star">
                      {pro.star}
                      <div className="star" />
                    </div>
                  </div>
                  <span className="product__PopularFoods__box___informetinProduct__price">
                    {" "}
                    {pro.price} تومان{" "}
                  </span>
                </div>
                <div className="product__PopularFoods___boxs___iconParent">
                  <FaRegEye className="product__PopularFoods___boxs___icon" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </motion.div>
  );
}
