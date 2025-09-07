import React, { useState } from "react";
import "./Login.css";
import { NavLink } from "react-router-dom";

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
import CustomIcon from "../../components/CustomIcon/CustomIcon";
import GetAttribute from "../../components/GetAttribute/GetAttribute";

export default function Login() {
  const [isInputErrore, setIsInputErrore] = useState(false);
  const theme = GetAttribute();
  const [formState, onInputHandler] = useForm(
    {
      username: {
        value: "",
        isValid: false,
      },
      password: {
        value: "",
        isValid: false,
      },
    },
    false
  );

  const loginFormhandler = (e) => {
    e.preventDefault();
    const userData = {
      identifier: formState.inputs.username.value,
      password: formState.inputs.password.value,
    };
    if (userData.identifier == "" || userData.password == "") {
      toast.error(" لطفا فیلد های لازم را پر کنید ", {
        position: "top-right",
      });
      setIsInputErrore(true);
    } else if (formState.isFormValid) {
      toast.error(" کاربر یافت نشد ", {
        position: "top-right",
      });
    } else
      toast.error(" لطفا فیلد های لازم را با دقت پر کنید ", {
        position: "top-right",
      });
    setIsInputErrore(true);
  };

  return (
    <div className="container">
      <ToastContainer icon={CustomIcon} />
      <div className="container-login">
        <div className="wrapper-login">
          <div className="login-img__brand">
            {theme == "light" ? (
              <img src="./images/brand/kisspng-logo-brand-font-food-product-5ba135c6507d76.6032541415372917183297.png" />
            ) : (
              <span className="login__brand">Rashel</span>
            )}
          </div>
          <form>
            <div className="login">
              <header className="login__title"> ورود </header>
              <Input
                className="login-form__username-input"
                id="username"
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
                className="login-form__password-input"
                id="password"
                type="text"
                placeholder=" پسورد خود را وارد کنید "
                element="input"
                isInputErrore={isInputErrore}
                validations={[
                  requiredValidator(),
                  minValidator(8),
                  maxValidator(20),
                ]}
                onInputHandler={onInputHandler}
              />{" "}
              <button
                type="submit"
                className="login__btn"
                onClick={(e) => loginFormhandler(e)}
              >
                ورود
              </button>
            </div>
          </form>
          <div className="login__signup">
            <span className="signup"> حساب کاربری ندارید ؟ </span>
            <NavLink className="check" to="/signup">
              {" "}
              ثبت نام{" "}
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
