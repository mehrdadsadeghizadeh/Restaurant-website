import React, { useEffect } from "react";
import ChefsSuggestionBoxes from "./ChefsSuggestionBoxes";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import "./ChefsSuggestion.css";

export default function ChefsSuggestion() {

  return (
    <>
      <div className="ChefsSuggestion">
        <div className="container">
          <motion.div
            className="ChefsSuggestion-title"
            style={{ opacity: 0 }}
            variants={fadeIn("left", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.7 }}
          >
            <p>
              <img src="./images/home/ChefsSuggestion/167845c639fc99aca387dc7dbaefcef9.png" />
              پیشنهاد سرآشپز
            </p>
          </motion.div>
          <motion.div
            className="ChefsSuggestion-boxes"
            style={{ opacity: 0 }}
            variants={fadeIn("right", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.7 }}
          >
            <Swiper
              slidesPerView={6}
              spaceBetween={30}
              loop={true}
              breakpoints={{
                1280: {
                  slidesPerView: 6,
                },
                991: {
                  slidesPerView: 5,
                },
                768: {
                  slidesPerView: 4,
                },
                600: {
                  slidesPerView: 3,
                },
                0: {
                  // centeredSlides: true,
                  slidesPerView: 2,
                },
              }}
              navigation={true}
              modules={[Navigation]}
              className="mySwiper"
              id="ChefsSuggestion-swiper"
            >
              <SwiperSlide>
                <ChefsSuggestionBoxes
                  img={
                    "./images/home/ChefsSuggestion/6c39181e0e8e6aa71f05eb20150324d7.png"
                  }
                  name={"سالاد سزار"}
                  text={"همراه سبزیجات  "}
                  price={150_000}
                  id={"100S11"}
                  grouping="salad"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ChefsSuggestionBoxes
                  img={
                    "./images/home/ChefsSuggestion/58351003a82b111d3dc658bb91b549de.png"
                  }
                  name={"برنج مخلوط"}
                  text={" همراه تخم مرغ   "}
                  price={400_000}
                  id="100R11"
                  grouping="rice"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ChefsSuggestionBoxes
                  img={
                    "./images/home/ChefsSuggestion/image-from-rawpixel-id-15277764-png.png"
                  }
                  name={"برنج گوشت"}
                  text={" همراه مرغ   "}
                  price={410_000}
                  id="100R13"
                  grouping="rice"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ChefsSuggestionBoxes
                  img={
                    "./images/home/ChefsSuggestion/image-from-rawpixel-id-15277489-png.png"
                  }
                  name={"برنج سینه مرغ"}
                  text={" همراه میگو   "}
                  price={440_000}
                  id="100R14"
                  grouping="fish"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ChefsSuggestionBoxes
                  img={
                    "./images/home/ChefsSuggestion/image-from-rawpixel-id-15098637-png.png"
                  }
                  name={"میگو"}
                  text={" همراه مخلفات   "}
                  price={760_000}
                  id="100F11"
                  grouping="fish"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ChefsSuggestionBoxes
                  img={
                    "./images/home/ChefsSuggestion/image-from-rawpixel-id-15098781-png.png"
                  }
                  name={"برنج سبزیجات"}
                  text={" همراه سبزیجات   "}
                  price={370_000}
                  id="100R12"
                  grouping="rice"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ChefsSuggestionBoxes
                  img={
                    "./images/home/ChefsSuggestion/image-from-rawpixel-id-15277489-png.png"
                  }
                  name={"میگو"}
                  text={" همراه میگو   "}
                  price={700_000}
                  id="100F13"
                  grouping="fish"
                />
              </SwiperSlide>
            </Swiper>
          </motion.div>
        </div>
        <div className="ChefsSuggestion__right__leaf"></div>
      </div>
    </>
  );
}
