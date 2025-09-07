import React from "react";

import { CiSearch } from "react-icons/ci";
import { TbSalad } from "react-icons/tb";
import { LuDessert } from "react-icons/lu";
import { PiBowlFood } from "react-icons/pi";
import { GiFoodChain } from "react-icons/gi";
import { MdOutlineEmojiFoodBeverage } from "react-icons/md";

import { PiLineVerticalLight } from "react-icons/pi";
import { IoIosContact } from "react-icons/io";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import "./Recipe.css";

export default function Recipe() {
  return (
    <>
      <div className="Recipe">
        <div className="container">
          <div className="Recipe-title">
            <motion.div
              style={{ opacity: 0 }}
              variants={fadeIn("left", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <p> طرز تهیه </p>
            </motion.div>
            <motion.div
              className="Recipe-search"
              style={{ opacity: 0 }}
              variants={fadeIn("right", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <input
                type="search"
                placeholder=" دنبال طرز تهیه کدوم غذایی ؟ "
              />
              <CiSearch className="Recipe-search__icon" />
              <select className="Recipe-search__select">
                <option>محبوب ترین</option>
                <option id="1"> جدید ترین </option>
                <option id="2"> بر ترین </option>
              </select>
              <select className="Recipe-search__select Recipe-search__select__foods">
                <option> سالاد </option>
                <option id="1"> دسر </option>
                <option id="2"> شام </option>
                <option id="3"> ماهی </option>
                <option id="4"> نوشیدنی </option>
              </select>
            </motion.div>
          </div>
          <div className="Recipe-sections">
            <motion.div
              className="Recipe-sections__category"
              style={{ opacity: 0 }}
              variants={fadeIn("left", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <div className="Recipe-sections__category__item">
                <TbSalad className="Recipe-sections__categore__item__icon" />
                <p> سالاد </p>
              </div>
              <div className="Recipe-sections__category__item">
                <LuDessert className="Recipe-sections__categore__item__icon" />{" "}
                <p> دسر </p>
              </div>{" "}
              <div className="Recipe-sections__category__item">
                <PiBowlFood className="Recipe-sections__categore__item__icon" />
                <p> شام </p>
              </div>{" "}
              <div className="Recipe-sections__category__item">
                <GiFoodChain className="Recipe-sections__categore__item__icon" />
                <p> ماهی </p>
              </div>
              <div className="Recipe-sections__category__item">
                <MdOutlineEmojiFoodBeverage className="Recipe-sections__categore__item__icon" />
                <p> نوشیدنی </p>
              </div>
            </motion.div>
            <motion.div
              className="Recipe-sections__imgFood"
              style={{ opacity: 0 }}
              variants={fadeIn("right", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <img src="./images/home/Recipe/seared-chicken-roast-cauliflower-salad-81a6d950.avif" />
            </motion.div>
            <motion.div
              className="Recipe-sections__boxes"
              style={{ opacity: 0 }}
              variants={fadeIn("right", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <div className="Recipe-sections__boxes__box">
                <div className="Recipe-sections__box__leafBox1"></div>
                <img src="./images/home/Recipe/6c39181e0e8e6aa71f05eb20150324d7.png" />
                <div>
                  <p className="Recipe-sections__boxes__box__name">
                    سالاد مخصوص{" "}
                  </p>
                  <div className="Recipe-sections__boxes__box__description">
                    <div className="Recipe-sections__boxes__box__description__item">
                      <p> ظرفیت</p>
                      <p>
                        <IoIosContact className="Recipe-sections__boxes__box__IoIosContact" />{" "}
                        2 نفره{" "}
                      </p>
                    </div>
                    <PiLineVerticalLight className="Recipe-sections__boxes__box__VerticalLight" />
                    <div className="Recipe-sections__boxes__box__description__item">
                      <p> زمان پخت </p>
                      <p> 1 ساعت 20 دقیقه </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="Recipe-sections__boxes__box">
                <div className="Recipe-sections__box__leafBox2"></div>
                <img src="./images/home/Recipe/kisspng-caesar-salad-buffet-bistro-food-salad-5abc165bda5350.6906541015222759318943.png" />
                <div>
                  <p className="Recipe-sections__boxes__box__name">
                    سالاد سزار{" "}
                  </p>
                  <div className="Recipe-sections__boxes__box__description">
                    <div className="Recipe-sections__boxes__box__description__item">
                      <p> ظرفیت</p>
                      <p>
                        <IoIosContact className="Recipe-sections__boxes__box__IoIosContact" />{" "}
                        3 نفره{" "}
                      </p>
                    </div>
                    <PiLineVerticalLight className="Recipe-sections__boxes__box__VerticalLight" />
                    <div className="Recipe-sections__boxes__box__description__item">
                      <p> زمان پخت </p>
                      <p> 1 ساعت 35 دقیقه </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="recipeImg__left__Strawberries"></div>
      </div>
    </>
  );
}
