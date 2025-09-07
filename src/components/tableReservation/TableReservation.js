import React, { useEffect, useState } from "react";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import "./TableReservation.css";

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

export default function TableReservation() {
  const [isInputErrore, setIsInputErrore] = useState(false);
  const [formState, onInputHandler] = useForm(
    {
      phone: {
        value: "",
        isValid: false,
      },
    },
    false
  );
  const userData = {
    phone: formState.inputs.phone.value,
  };
  const tableReservationHandler = () => {
    if (userData.phone === "") {
      if (!toast.isActive(13, "friendRequest")) {
        toast(" شمارتو هنوز وارد نکردی 😒 ", {
          position: "top-right",
          // autoClose: false,
          closeOnClick: true,
          // draggable: false,
          type: "error",
          toastId: 13,
        }
      );
      }
      setIsInputErrore(true);
      
    } else if (formState.isFormValid) {
      toast.success("همکاران ما به زودی با شما تماس خواهند گرفت", {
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
      <div className="TableReservation">
        <ToastContainer containerId={"friendRequest"} icon={CustomIcon} />
        <div className="container">
          <div className="TableReservation__leafBehindSections"></div>
          <div className="TableReservation-sections">
            <div className="TableReservation-sections__Description">
              <div className="TableReservation-sections__Description__leafBehindSections"></div>
              <div className="TableReservation-sections__Description__onion"></div>
              <motion.div
                style={{ opacity: 0 }}
                variants={fadeIn("up", 0.3)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.7 }}
              >
                <p className="TableReservation-sections__Description__name">
                  رزرو میز
                </p>
              </motion.div>
              <motion.div
                style={{ opacity: 0 }}
                variants={fadeIn("up", 0.4)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.7 }}
              >
                <p className="TableReservation-sections__Description__title">
                  هم اکنون میز خود را رزرو کنید
                </p>
              </motion.div>
              <motion.div
                style={{ opacity: 0 }}
                variants={fadeIn("up", 0.5)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.7 }}
              >
                <p className="TableReservation-sections__Description__text">
                  همکاران ما در کمترین زمان ممکن با شما تماس خواهند گرفت.
                </p>
              </motion.div>
              <motion.div
                style={{ opacity: 0 }}
                variants={fadeIn("up", 0.6)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.7 }}
              >
                <Input
                  className=""
                  id="phone"
                  type="text"
                  placeholder=" ...تلفن شما  "
                  element="input"
                  isInputErrore={isInputErrore}
                  validations={[
                    requiredValidator(),
                    maxValidator(30),
                    phonenValidator(),
                  ]}
                  onInputHandler={onInputHandler}
                />
              </motion.div>{" "}
              <motion.div
                style={{ opacity: 0 }}
                variants={fadeIn("up", 0.7)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.7 }}
              >
                <button onClick={tableReservationHandler}> ارسال </button>
              </motion.div>
            </div>
            <div className="TableReservation-sections__leafBehindImg"></div>
            <img src="./images/home/TableReservation/8f91f591e44f80ccda068004ae4d6c8a.png" />
          </div>
        </div>
      </div>
    </>
  );
}
