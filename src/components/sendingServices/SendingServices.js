import React from "react";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import "./SendingServices.css";

export default function SendingServices() {
  return (
    <>
      <div className="SendingServices">
        <div className="container">
          <div className="SendingServices-items">
            
            <motion.div className="SendingServices-Description"
            style={{ opacity: 0 }}
            variants={fadeIn("left", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.7 }}>
              <div className="SendingServices-Description__title">
                <p>دارای خدمات</p>
                <p > <span>تحویل</span> مواد غذایی !</p>
              </div>
              <div className="SendingServices-Description__text">
                هر کجا که هستی ، فقط کافیه لوکیشنتو بفرستی تا در کمترین زمان
                ممکن غذای مورد علاقه خود را تحویل بگیرید ، ما در تلاش هستیم تا
                بهترین خدمات را به شما ارایه بدهیم.
              </div>
              <div className="SendingServices-Description__location">
                <img src="./images/home/SendingServices/ca506f6caf2a9dfb39b01910e635c2fd.png" />
                <div>
                  <p className="SendingServices-Description__location__title">
                    {" "}
                    ارسال سریع{" "}
                  </p>
                  <p className="SendingServices-Description__location__text">
                    {" "}
                    فقط کافیه لوکیشنتو بفرستی{" "}
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div className="SendingServices-img"
            style={{ opacity: 0 }}
            variants={fadeIn("right", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.7 }}>
              <img src="./images/home/SendingServices/a782db41e752eabc97bbd138e3606c87.png" />
            </motion.div>
          </div>
        </div>
        <div className="sendingServices__right__leaf"></div>
        <div className="sendingServices__right__Strawberries"></div>
        <div className="sendingServices__leftBottom__leaf"></div>
      </div>
    </>
  );
}
