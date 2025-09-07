import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Signup.css";

import Input from "../../components/Form/Input";
import {
  requiredValidator,
  minValidator,
  maxValidator,
  emailValidator,
  phonenValidator,
} from "../../validators/rules";
import { useForm } from "../../hooks/useForm";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomIcon from "../../components/CustomIcon/CustomIcon"
import GetAttribute from "../../components/GetAttribute/GetAttribute"

export default function Signup() {
  const [isInputErrore, setIsInputErrore] = useState(false);
  const theme = GetAttribute()
  const [formState, onInputHandler] = useForm(
    {
      name: {
        value: "",
        isValid: false,
      },
      phone: {
        value: "",
        isValid: false,
      },
      email: {
        value: "",
        isValid: false,
      },
      password1: {
        value: "",
        isValid: false,
      },
      password2: {
        value: "",
        isValid: false,
      },
    },
    false
  );
  const signupFormhandler = (e) => {
    e.preventDefault();
    const userData = {
      name: formState.inputs.name.value,
      phone: formState.inputs.phone.value,
      email: formState.inputs.email.value,
      password1: formState.inputs.password1.value,
      password2: formState.inputs.password2.value,
    };
    const hasEmptyValue = Object.values(userData).some((value) => {
      return value === null || value === undefined || value === "";
    });

    if (hasEmptyValue) {
      toast.error(" لطفا فیلد های لازم را پر کنید ", {
        position: "top-right",
      });
      setIsInputErrore(true);
    } else if (userData.password1 !== userData.password2) {
      toast.error(" پسورد ها با هم برابر نیستند ", {
        position: "top-right",
      });
    } else if (formState.isFormValid) {
      toast.warning(
        " سایت در حال به روز رسانی میباشد ،بعدا دوباره امتحان کنید ",
        {
          position: "top-right",
        }
      );
    } else
      toast.error(" لطفا فیلد های لازم را با دقت پر کنید ", {
        position: "top-right",
      });
    setIsInputErrore(true);
  };
  return (
    <div className="container">
      <ToastContainer icon={CustomIcon} />
      <div className="container-signup">
        <div className="wrapper-signup">
          <div className="signup-img__brand">
             {theme == "light" ? (
              <img src="./images/brand/kisspng-logo-brand-font-food-product-5ba135c6507d76.6032541415372917183297.png" />
            ) : (
              <span className="login__brand">Rashel</span>
            )}
          </div>
          <form>
            <div className="signup">
              <header className="signup__title"> ثبت نام </header>
              <Input
                className="signup__input__phone"
                id="name"
                type="text"
                placeholder=" نام و نام خانوادگی "
                element="input"
                isInputErrore={isInputErrore}
                validations={[
                  requiredValidator(),
                  minValidator(6),
                  maxValidator(30),
                ]}
                onInputHandler={onInputHandler}
              />{" "}
              <Input
                className="signup__input__phone"
                id="phone"
                type="text"
                placeholder=" شماره موبایل خود را وارد کنید  "
                element="input"
                isInputErrore={isInputErrore}
                validations={[
                  requiredValidator(),
                  maxValidator(11),
                  phonenValidator(),
                ]}
                onInputHandler={onInputHandler}
              />
              <Input
                className="signup__input__email"
                id="email"
                type="text"
                placeholder=" ایمیل خود  را وارد کنید "
                element="input"
                isInputErrore={isInputErrore}
                validations={[
                  requiredValidator(),
                  emailValidator(),
                ]}
                onInputHandler={onInputHandler}
              />
              <Input
                className="signup__input__password"
                id="password1"
                type="text"
                placeholder=" رمز ورود خود را وارد کنید "
                element="input"
                isInputErrore={isInputErrore}
                validations={[
                  requiredValidator(),
                  minValidator(8),
                  maxValidator(18),
                ]}
                onInputHandler={onInputHandler}
              />
              <Input
                className="signup__input__password"
                id="password2"
                type="text"
                placeholder=" رمز ورود خود را  مجدد وارد کنید "
                element="input"
                isInputErrore={isInputErrore}
                validations={[
                  requiredValidator(),
                  minValidator(8),
                  maxValidator(18),
                ]}
                onInputHandler={onInputHandler}
              />
              <button className="signup__btn" onClick={signupFormhandler}>
                {" "}
                ثبت نام{" "}
              </button>
            </div>
          </form>
          <div className="signup__login">
            <span className="login"> حساب کاربری دارید ؟ </span>
            <NavLink className="check" to="/login">
              وارد شوید
            </NavLink>
          </div>
          <div className="backTpHome">
            <NavLink className="check" to="/">
              <span> بازگشت به خانه </span>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}
