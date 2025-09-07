import React, { useEffect, useRef, useState } from "react";
import { AiFillInstagram } from "react-icons/ai";
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io5";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import "./Footer.css";
import { useLocation } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomIcon from "../CustomIcon/CustomIcon";

import Input from "../../components/Form/Input";
import {
  requiredValidator,
  minValidator,
  maxValidator,
  emailValidator,
  phonenValidator,
} from "../../validators/rules";
import { useForm } from "../../hooks/useForm";
import useWindowSize from "../../hooks/useWindowSize";
import GetAttribute from "../../components/GetAttribute/GetAttribute";
import { div } from "framer-motion/client";

export default function Footer() {
  const [isInputErrore, setIsInputErrore] = useState(false);
  const [formState, onInputHandler] = useForm(
    {
      email: {
        value: "",
        isValid: false,
      },
    },
    false
  );
  const location = useLocation();
  const footerRef = useRef();
  const theme = GetAttribute();
  const size = useWindowSize();
  const shouldHide =
    size.width < 600 && location.pathname === "/tablereservation";

  useEffect(() => {
    if (location.pathname == "/login" || location.pathname == "/signup") {
      footerRef.current.style.display = "none";
    } else {
      footerRef.current.style.display = "block";
    }
  }, [location]);

  const userData = {
    email: formState.inputs.email.value,
  };
  const joiningHandler = () => {
    if (userData.email === "") {
      toast.error(" ایمیلتو وارد نکردی 😒 ", {
        position: "top-right",
      });
      setIsInputErrore(true);
    } else if (formState.isFormValid) {
      toast.success("از این به بعد از تخفیفات جا نمیمونی", {
        position: "top-right",
      });
    } else
      toast.error(" لطفا فیلد های لازم را با دقت پر کنید ", {
        position: "top-right",
      });
    setIsInputErrore(true);
  };

  return (
    <>
      <div className="footer" ref={footerRef}>
        <ToastContainer icon={CustomIcon} />

        <div
          className="container"
          style={{ display: shouldHide ? "none" : "block" }}
        >
          <motion.div
            className="footer-sections"
            style={{ opacity: 0 }}
            variants={fadeIn("up", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.7 }}
          >
            <div className="footer-sections-about">
              {theme == "light" ? (
                <img src="/images/brand/kisspng-logo-brand-font-food-product-5ba135c6507d76.6032541415372917183297.png" />
              ) : (
                <div className="footer-brand">
                     Rachel
                </div>
              )}
              <p>
                تو رستوران ما یه سفر آشپزی استثنایی را میتونی تجربه کنی، جایی که
                هر بیای بازم ازش سیر نمیشی. زیبایی و لذت را در هر غذایی که سرو
                می کنیم را تجربه کن و یک تجربه غذاخوری به یاد ماندنی را با ما در
                آغوش بگیر.
              </p>
            </div>
            <div className="footer-sections-items">
              <div className="footer-sections-item footer-sections-item__products">
                <h1> محصولات </h1>
                <a> غذاهای دریایی </a>
                <a> غذاهای چینی </a>
                <a> غذاهای ایرانی </a>
                <a> غذاهای تایلندی </a>
              </div>
              <div className="footer-sections-item footer-sections-item__usefulLinks">
                <h1> لینک های مفید </h1>
                <a> خانه </a>
                <a> درباره ما </a>
                <a> غذاهای پر طرفدار </a>
              </div>
              <div className="footer-sections-item footer-sections-item__contactUs">
                <h1> تماس بگیرید </h1>
                <p>6125439283+</p>
                <p> 9373420815 </p>
                <p> youfood@gmail.com </p>
              </div>
              <div className="footer-sections-item footer-sections-item__joining">
                <h1> به جمع ما به پیوندید </h1>
                <Input
                  className="login-form__username-input"
                  id="email"
                  type="text"
                  placeholder=" ...ایمیل شما  "
                  element="input"
                  isInputErrore={isInputErrore}
                  validations={[
                    requiredValidator(),
                    maxValidator(30),
                    emailValidator(),
                  ]}
                  onInputHandler={onInputHandler}
                />
                <button onClick={joiningHandler}> پیوستن </button>
                <div className="footer-sections-item__joining__icons">
                  <AiFillInstagram className="footer-sections-item__joining__icon" />
                  <FaFacebookF className="footer-sections-item__joining__icon" />
                  <FaTwitter className="footer-sections-item__joining__icon" />
                  <IoLogoYoutube className="footer-sections-item__joining__icon" />
                </div>
              </div>
            </div>
          </motion.div>
          <div className="copyright">
            <motion.div
              style={{ opacity: 0 }}
              variants={fadeIn("up", 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0 }}
            >
              copyright &copy;2024 | طراحی و توسعه : مهرداد صادقی زاده
            </motion.div>
            <div className="footer-copyright__leaf"></div>
            <div className="footer-copyright__Strawberries"></div>
          </div>
        </div>
      </div>
    </>
  );
}
