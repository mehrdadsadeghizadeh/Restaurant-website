import React, { useContext, useEffect, useRef, useState } from "react";
import { ProductContext } from "./../../context/updateContOrders";

import "./Cart.css";
import { Link } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomIcon from "../../components/CustomIcon/CustomIcon";

import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdClear } from "react-icons/md";
import { BsFillCartCheckFill } from "react-icons/bs";
import { TbTruckLoading } from "react-icons/tb";
import { BiSolidTruck } from "react-icons/bi";
import { MdDeliveryDining } from "react-icons/md";

import { TiTick } from "react-icons/ti";

export default function Cart() {
  const getProduct = JSON.parse(localStorage.getItem("cart")) || [];
  const [product, setProduct] = useState(getProduct);
  const [totalCart, setTotalCart] = useState();
  const { updateProductCount } = useContext(ProductContext);
  const NumberInputControlRef = useRef();
  const handleInputChangeInputRef = useRef();

  const handleInputChange = (productId, newQuantity) => {
    setProduct(
      product.map((product) =>
        product.id === productId
          ? { ...product, count: parseInt(newQuantity, 10) || 0 }
          : product
      )
    );
  };
  const handleIncrease = (productId) => {
    setProduct(
      product.map((product) =>
        product.id === productId
          ? { ...product, count: product.count + 1 }
          : product
      )
    );
  };

  const handleDecrease = (productId) => {
    setProduct(
      product.map((product) =>
        product.id === productId
          ? { ...product, count: product.count - 1 }
          : product
      )
    );
  };

  if (product) {
    const productIndex = product.findIndex((product) => product.count == 0);
    if (productIndex !== -1) {
      product.splice(productIndex, 1);
      localStorage.setItem("cart", JSON.stringify(product));
      toast.info(" محصول از سبد خرید شما حذف شد. ", {
        position: "top-right",
      });
    }
  }

  const removeProductInCart = (id) => {
    const newProducts = product.filter((item) => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(product));
    setProduct(newProducts);
    toast.info(" محصول از سبد خرید شما حذف شد. ", {
      position: "top-right",
    });
  };

  useEffect(() => {
    if (product) {
      const newTotal = product.reduce((accumulator, product) => {
        return accumulator + product.price * product.count;
      }, 0);
      setTotalCart(newTotal);
    }
  }, [product]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(product));
  }, [product]);

  // send cont in the usecontext
  useEffect(() => {
    let getcount = [];
    if (product) {
      product.map((pro) => {
        getcount.push(pro.count);
      });
    }
    const sumCount = getcount.reduce(
      (accumulator, currentValue) => accumulator + currentValue,
      0
    );
    updateProductCount(sumCount);
  }, [handleInputChange, handleIncrease, handleDecrease]);

  const orderConfirmationHandler = () => {
    toast.warning(" با عرض پوزش ،  سایت در حال به روز رسانی میباشد !", {
      position: "top-right",
    });
  };

  return (
    <div className="container">
      <ToastContainer icon={CustomIcon} />
      <div className="cart">
        {product.length ? (
          <>
            <div className="wrapper__cart__header">
              <div className="wrapper_cart__header___item" id="steps-bar">
                <div className="wrapper_cart__header___items ">
                  <BsFillCartCheckFill className="step-indicator active" />
                  <span> تایید سفارش </span>
                </div>{" "}
                <div className="wrapper_cart__header___items ">
                  <TbTruckLoading className="step-indicator" />
                  <span> بارگیری </span>
                </div>{" "}
                <div className="wrapper_cart__header___items ">
                  <BiSolidTruck className="step-indicator" />
                  <span> در حال ارسال </span>
                </div>
                <div className="wrapper_cart__header___items ">
                  <TiTick className="step-indicator" />
                  <span> ارسال شد </span>
                </div>
              </div>
            </div>
            <div className="wrapper__cart___products">
              <div className="cart__products___CartTotal">
                <div className="cart__products___CartTotalBox">
                  <p className="cart__products___CartTotalBox__title">
                    {" "}
                    سبد خرید شما{" "}
                  </p>
                  <div className="cart__products___CartTotalBox___items___items">
                    <div className="cart__products___CartTotalBox___items">
                      <p> جمع سبد خرید </p>
                      <p> هزینه ارسال </p>
                      <p> کپن تخفیف </p>
                      <p> مبلغ پرداختی </p>
                    </div>
                    <div className="cart__products___CartTotalBox___items">
                      <span> {parseInt(totalCart).toLocaleString()} </span>
                      <span> 25,000 </span>
                      <span> - </span>
                      <span> {(totalCart + 25000).toLocaleString()} </span>
                    </div>
                  </div>
                  <button onClick={orderConfirmationHandler}>
                    {" "}
                    تایید سفارشات و ادامه{" "}
                  </button>
                </div>
              </div>
              <div className="cart__products___boxs">
                {product.map((pro) => (
                  <div className="cart__products___box" key={pro.id}>
                    <div className="cart__products___box___img">
                      <img src={pro.img} />
                    </div>
                    <div className="cart__products___box___informatin1">
                      <span className="cart__products___box___informatin___name">
                        {pro.name}
                      </span>
                      <span className="cart__products___box___informatin___size">
                        {" "}
                        360 گرم{" "}
                      </span>
                      <span className="cart__products___box___informatin___star">
                        {pro.star} <div className="star"></div>{" "}
                      </span>
                    </div>
                    <div className="cart__products___box___informatin2">
                      <span> {pro.description} </span>
                      <span>
                        {" "}
                        {(pro.count * pro.price).toLocaleString()} تومان
                      </span>
                      <div>
                        <div>
                          <div
                            className="NumberInputControl"
                            ref={NumberInputControlRef}
                          >
                            <button
                              onClick={() => {
                                handleIncrease(pro.id);
                              }}
                              className="NumberInputControl__handleIncreaseBtn"
                            >
                              +
                            </button>
                            <input
                              type="number"
                              value={pro.count}
                              onChange={(e) =>
                                handleInputChange(pro.id, e.target.value)
                              }
                              className="NumberInputControl__handleInputChangeInput"
                              ref={handleInputChangeInputRef}
                            />
                            <button
                              onClick={() => handleDecrease(pro.id)}
                              className="NumberInputControl__handleDecreaseBtn"
                            >
                              -
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="order__confirmation">
                      <span>
                        تایید و ادامه سفارش{" "}
                        <MdKeyboardArrowLeft className="order__confirmation___arrow" />
                      </span>
                    </div>
                    <div className="clear__product">
                      <MdClear onClick={() => removeProductInCart(pro.id)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="notProduct">
            <div className="notProduct__img">
              <img src="./images/cart/df63240a2957f608c3a7417b2df39940.png" />
            </div>
            <h1> سبد خرید شما خالی میباشد !</h1>
            <h2>
              {" "}
              از قسمت{" "}
              <Link to="/menu" className="notProduct__menuLink">
                {" "}
                منو{" "}
              </Link>{" "}
              میتوانید غذای مورد علاقه خود را سفارس دهید .
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}
