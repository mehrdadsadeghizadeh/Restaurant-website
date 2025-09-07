import React from "react";

import { AiFillInstagram } from "react-icons/ai";
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io5";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import "./ContactChef.css";
export default function ContactChef() {
  return (
    <>
      <div className="ContactChef">
        <div className="container">
          <div className="ContactChef-title">
            <motion.div
            style={{ opacity: 0 }}
            variants={fadeIn("left", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.7 }}>
              <p>
                {" "}
                با <span>سرآشپز های</span> ما در ارتباط باشید{" "}
              </p>
            </motion.div>
            <motion.div
            style={{ opacity: 0 }}
            variants={fadeIn("right", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.7 }}>
              <button> مشاهده همه سرآشپزها </button>
            </motion.div>
          </div>
          <motion.div className="ContactChef-boxes"
          style={{ opacity: 0 }}
          variants={fadeIn("up", 0.25)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.7 }}>
            <div className="ContactChef-box">
              <div className="ContactChef-box__parentImg">
                <img src="./images/home/ContactChef/kisspng-chef-de-partie-cooking-stock-photography-whisk-chef-5ab9426cd8c769.9575365515220906048879.png" />
              </div>
              <p className="ContactChef-box__nameChef"> مینا میهن دوست </p>
              <p className="ContactChef-box__history">
                {" "}
                همراه با 11 سال سابقه کار
              </p>
              <div className="ContactChef-Communication">
                <span>
                  <AiFillInstagram />
                </span>
                <span>
                  <FaFacebookF />
                </span>
                <span>
                  <FaTwitter />
                </span>
                <span>
                  <IoLogoYoutube />
                </span>
              </div>
            </div>{" "}
            <div className="ContactChef-box">
              <div className="ContactChef-box__parentImg">
                <img src="./images/home/ContactChef/kisspng-chef-restaurant-cooking-food-menu-5af3b926b805b9.3525376415259220867538.png" />
              </div>
              <p className="ContactChef-box__nameChef"> نرگس آریایی </p>
              <p className="ContactChef-box__history">
                {" "}
                همراه با 3 سال سابقه کار
              </p>
              <div className="ContactChef-Communication">
                <span>
                  <AiFillInstagram />
                </span>
                <span>
                  <FaFacebookF />
                </span>
                <span>
                  <FaTwitter />
                </span>
                <span>
                  <IoLogoYoutube />
                </span>
              </div>
            </div>{" "}
            <div className="ContactChef-box">
              <div className="ContactChef-box__parentImg">
                <img src="./images/home/ContactChef/kisspng-personal-chef-restaurant-food-cook-female-chef-5b48f4a7eb9555.035241191531507879965.png" />
              </div>
              <p className="ContactChef-box__nameChef"> آرش خسروی راد </p>
              <p className="ContactChef-box__history">
                {" "}
                همراه با 15 سال سابقه کار
              </p>
              <div className="ContactChef-Communication">
                <span>
                  <AiFillInstagram />
                </span>
                <span>
                  <FaFacebookF />
                </span>
                <span>
                  <FaTwitter />
                </span>
                <span>
                  <IoLogoYoutube />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
