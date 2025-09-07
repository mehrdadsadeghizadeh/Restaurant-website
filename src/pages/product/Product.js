import React, { useContext, useEffect, useRef, useState } from "react";
import productsList from "../../productsList";
import PopularFoodSlider from "../../components/PopularFoodSlider/PopularFoodSlider";
import "./Product.css";

import { useParams, Navigate, useLocation } from "react-router-dom";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import { ProductContext } from "../../context/updateContOrders";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomIcon from "../../components/CustomIcon/CustomIcon";

import { TbClockHour7 } from "react-icons/tb";
import { FaRegCommentDots } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { FaHeart } from "react-icons/fa6";
import { HiArrowUpCircle } from "react-icons/hi2";

export default function Product() {
  const [product, setProduct] = useState(productsList);
  const [hasProductState, setHasProductState] = useState(false);
  const [sendCount, setSendCount] = useState();
  const [count, setCount] = useState([1]);
  const [countInput, setCountInput] = useState(1);
  const NumberInputControlRef = useRef();
  const handleInputChangeInputRef = useRef();
  const { updateProductCount } = useContext(ProductContext);

  const location = useLocation();

  let params = useParams();
  let hasParams = product.some((pro) => pro.id == params.id);

  useEffect(() => {
    let getAllProduct = JSON.parse(localStorage.getItem("cart")) || [];
    let hasProduct = getAllProduct.find((pro) => pro.id == params.id);
    if (hasProduct) {
      setHasProductState(true);
      setCountInput(hasProduct.count);
    } else {
      setHasProductState(false);
    }
  }, []);

  function AddToCart(product) {
    let cart = [];
    let prevOrders = [];
    let cartData = {
      description: product.description,
      grouping: product.grouping,
      id: product.id,
      img: product.img,
      name: product.name,
      price: product.price,
      star: product.star,
      statusOrders: 1,
      count: 1,
    };
    cart.push(cartData);
    let getAllProduct = JSON.parse(localStorage.getItem("cart")) || [];
    if (getAllProduct) prevOrders = getAllProduct;
    const productIndex = getAllProduct.findIndex(
      (pro) => pro.id === getAllProduct.id
    );

    if (!productIndex !== -1) {
      prevOrders.push(...cart);
      localStorage.setItem("cart", JSON.stringify(prevOrders));
      prevOrders.map((pro) => {
        setCount((prevCount) => [...prevCount, pro.count]);
      });

      setHasProductState(true);
      setSendCount(prevOrders);
       toast.success(" با موفقیت به سبد خرید اضافه شد ", {
            position: "top-right",
          });
    }
  }

  // NumberInputControl
  useEffect(() => {
    const getGrouping = product.filter((pro) => pro.id == params.id)[0]
      .grouping;
    if (
      location.pathname === `/product/${getGrouping}/${params.id}` &&
      NumberInputControlRef.current
    ) {
      NumberInputControlRef.current.style.border = "none";
      handleInputChangeInputRef.current.style.color = "var(--background-color-body)";
    }
  }, [countInput, hasProductState]);

  const handleInputChange = (e) => {
    setCountInput(Number(e.target.value));
  };
  const handleIncrease = () => {
    setCountInput(countInput + 1);
  };

  const handleDecrease = () => {
    setCountInput(countInput > 0 ? countInput - 1 : 0);
  };

  useEffect(() => {
    // update count in local storege
    const products = JSON.parse(localStorage.getItem("cart")) || [];
    const productIndex = products.findIndex(
      (product) => product.id === params.id
    );
    if (productIndex !== -1) {
      products[productIndex].count = countInput;
      localStorage.setItem("cart", JSON.stringify(products));
    }
    // remove pro in loacl and btn cart
    if (countInput == 0) {
      setHasProductState(false);
      const getProductsInLocal = JSON.parse(localStorage.getItem("cart")) || [];
      const productIndex = getProductsInLocal.findIndex(
        (product) => product.id === params.id
      );
      getProductsInLocal.splice(productIndex, 1);
      localStorage.setItem("cart", JSON.stringify(getProductsInLocal));
      setCountInput(1);
    }
  }, [countInput]);

  // send cont in the usecontext
  useEffect(() => {
    updateProductCount((prevCount) => prevCount + countInput);
  }, [handleInputChange, handleIncrease, handleDecrease]);

  return (
    <div className="container">
      <ToastContainer icon={CustomIcon} />
      <div className="product">
        <div className="product__show">
          <div className="product__plantTop"></div>
          <div className="product__plantBottom"></div>
          {!hasParams ? (
            <Navigate to="/products"></Navigate>
          ) : (
            product
              .filter((pro) => pro.id == params.id)
              .map((pro) => (
                <div className="product__box" key={pro.id}>
                  <div className="product__box___img">
                    <img src={pro.img} />
                  </div>
                  <div className="product__box___information">
                    <motion.div
                      className="product__box___information___name"
                      style={{ opacity: 0 }}
                      variants={fadeIn("up", 0.3)}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.7 }}
                    >
                      {" "}
                      {pro.name}{" "}
                    </motion.div>
                    <motion.div
                      className="product__box___information___description"
                      style={{ opacity: 0 }}
                      variants={fadeIn("up", 0.4)}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.7 }}
                    >
                      یک غذاخوری پر جنب و جوش و خوش طعم در رستوران ما ، گوجه
                      فرنگی خشک شده و سس بر پایه گوجه فرنگی برنجی.
                    </motion.div>
                    <motion.div
                      className="product__box___information__size"
                      style={{ opacity: 0 }}
                      variants={fadeIn("up", 0.5)}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.7 }}
                    >
                      <p> وزن </p>
                      <div className="product__box___information__size___btn">
                        <button> 360 گرم </button>
                        <button> 480 گرم </button>
                        <button> 570 گرم </button>
                      </div>
                    </motion.div>
                    <motion.div
                      className="product__box___information__buildFood"
                      style={{ opacity: 0 }}
                      variants={fadeIn("up", 0.6)}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.7 }}
                    >
                      <p> غذای خودتو بساز </p>
                      <div className="product__box___information__buildFood___img">
                        <div className="product__box___information__buildFood___img___div">
                          <img src="/images/product/e78a853bd447966ad0baaf2d2bccfda2.png" />
                          <div className="checkbox-wrapper-31">
                            <input type="checkbox" />
                            <svg viewBox="0 0 35.6 35.6">
                              <circle
                                className="background"
                                cx="17.8"
                                cy="17.8"
                                r="17.8"
                              ></circle>
                              <circle
                                className="stroke"
                                cx="17.8"
                                cy="17.8"
                                r="14.37"
                              ></circle>
                              <polyline
                                className="check"
                                points="11.78 18.12 15.55 22.23 25.17 12.87"
                              ></polyline>
                            </svg>
                          </div>
                        </div>
                        <div className="product__box___information__buildFood___img___div">
                          <img src="/images/product/53ebc0aa4b6f7d43dbeccc1f1753e067.png" />
                          <div className="checkbox-wrapper-31">
                            <input type="checkbox" />
                            <svg viewBox="0 0 35.6 35.6">
                              <circle
                                className="background"
                                cx="17.8"
                                cy="17.8"
                                r="17.8"
                              ></circle>
                              <circle
                                className="stroke"
                                cx="17.8"
                                cy="17.8"
                                r="14.37"
                              ></circle>
                              <polyline
                                className="check"
                                points="11.78 18.12 15.55 22.23 25.17 12.87"
                              ></polyline>
                            </svg>
                          </div>
                        </div>
                        <div className="product__box___information__buildFood___img___div">
                          <img src="/images/product/53ebc0aa4b6f7d43d.png" />
                          <div className="checkbox-wrapper-31">
                            <input type="checkbox" />
                            <svg viewBox="0 0 35.6 35.6">
                              <circle
                                className="background"
                                cx="17.8"
                                cy="17.8"
                                r="17.8"
                              ></circle>
                              <circle
                                className="stroke"
                                cx="17.8"
                                cy="17.8"
                                r="14.37"
                              ></circle>
                              <polyline
                                className="check"
                                points="11.78 18.12 15.55 22.23 25.17 12.87"
                              ></polyline>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                    <motion.div
                      className="product__box___information__addToCart__deliveryTime"
                      style={{ opacity: 0 }}
                      variants={fadeIn("up", 0.7)}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.7 }}
                    >
                      <div className="product__box___information__deliveryTime">
                        <TbClockHour7 className="product__box___information__deliveryTime__icon" />
                        {pro.description}
                      </div>
                      <div className="product__box___information__addToCart">
                        {hasProductState ? (
                          <div>
                            <div
                              className="NumberInputControl"
                              ref={NumberInputControlRef}
                            >
                              <button
                                onClick={() => {
                                  handleIncrease();
                                }}
                                className="NumberInputControl__handleIncreaseBtn"
                              >
                                +
                              </button>
                              <input
                                type="number"
                                value={countInput}
                                onChange={handleInputChange}
                                className="NumberInputControl__handleInputChangeInput"
                                ref={handleInputChangeInputRef}
                              />
                              <button
                                onClick={handleDecrease}
                                className="NumberInputControl__handleDecreaseBtn"
                              >
                                -
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button onClick={() => AddToCart(pro)}>
                            افزودن به سبد خرید
                          </button>
                        )}

                        <div className="vertical" />
                        <p> {pro.price.toLocaleString()} تومان </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              ))
          )}
          <PopularFoodSlider />
        </div>
        <div className="product__comments">
          <div className="product__comments___title">
            <FaRegCommentDots className="product__comments___title___icon" />
            <p className="product__comments___title___name"> نظرات کاربران </p>
            <p className="product__comments___title___cont"> 5 </p>
          </div>
          <div className="product__comments___star__view">
            <div className="product__comments___star">
              <span> 4.5 </span>
              <div className="star" />
            </div>
            <div className="product__comments___view">
              <span> 231 </span>
              <FaEye className="product__comments___view__icon" />{" "}
            </div>
          </div>
          <div className="product__comments___boxs">
            <motion.div
              className="product__comments___box"
              style={{ opacity: 0 }}
              variants={fadeIn("right", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <div className="product__comments___box___header">
                <div>
                  <img
                    className="product__comments___box___header___img"
                    src="/images/comments/image-from-rawpixel-id-398827-jpeg.jpg"
                  />
                  <p className="product__comments___box___header___name">
                    {" "}
                    محمد باقری{" "}
                  </p>
                </div>
                <HiOutlineDotsVertical className="product__comments___box___header___name___icon"/>
              </div>
              <div className="product__comments___box___main">
                <p>
                  خیلی غذای لذیذ و خوشمزه ایی هست پیشنهاد میکنم حتما تست کنید 👌
                </p>
              </div>
              <div className="product__comments___box___footer">
                <div> 3 روز پیش </div>
                <div>
                  {" "}
                  18{" "}
                  <FaHeart className="product__comments___box___footer___icon" />{" "}
                </div>
              </div>
            </motion.div>
            <motion.div
              className="product__comments___box"
              style={{ opacity: 0 }}
              variants={fadeIn("right", 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <div className="product__comments___box___header">
                <div>
                  <img
                    className="product__comments___box___header___img"
                    src="/images/comments/image-from-rawpixel-id-560937-jpeg.jpg"
                  />
                  <p className="product__comments___box___header___name">
                    {" "}
                    کامران خدادادی
                  </p>
                </div>
                <HiOutlineDotsVertical className="product__comments___box___header___name___icon"/>
              </div>
              <div className="product__comments___box___main">
                <p>بهترین غذایی که تو عمرم خوردم.</p>
              </div>
              <div className="product__comments___box___footer">
                <div> 3 روز پیش </div>
                <div>
                  {" "}
                  9{" "}
                  <FaHeart className="product__comments___box___footer___icon" />{" "}
                </div>
              </div>
            </motion.div>
            <motion.div
              className="product__comments___box"
              style={{ opacity: 0 }}
              variants={fadeIn("right", 0.7)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <div className="product__comments___box___header">
                <div>
                  <img
                    className="product__comments___box___header___img"
                    src="/images/comments/image-from-rawpixel-id-13029016-jpeg.jpg"
                  />
                  <p className="product__comments___box___header___name">
                    {" "}
                    رستا رحیمی
                  </p>
                </div>
                <HiOutlineDotsVertical className="product__comments___box___header___name___icon" />
              </div>
              <div className="product__comments___box___main">
                <p>حتما حتما امتحانش کنید ، پشیمون نمیشید ، خیلی عالیه 🎈</p>
              </div>
              <div className="product__comments___box___footer">
                <div> 4 روز پیش </div>
                <div>
                  {" "}
                  11{" "}
                  <FaHeart className="product__comments___box___footer___icon" />{" "}
                </div>
              </div>
            </motion.div>
            <motion.div
              className="product__comments___box"
              style={{ opacity: 0 }}
              variants={fadeIn("right", 0.9)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
            >
              <div className="product__comments___box___header">
                <div>
                  <img
                    className="product__comments___box___header___img"
                    src="/images/comments/image-from-rawpixel-id-16949495-jpeg.jpg"
                  />
                  <p className="product__comments___box___header___name">
                    {" "}
                    فرشته رستمی
                  </p>
                </div>
                <HiOutlineDotsVertical  className="product__comments___box___header___name___icon"/>
              </div>
              <div className="product__comments___box___main">
                <p>خیلی خوش طعمه من که عاشقشم 💝</p>
              </div>
              <div className="product__comments___box___footer">
                <div> 5 روز پیش </div>
                <div>
                  {" "}
                  23{" "}
                  <FaHeart className="product__comments___box___footer___icon" />{" "}
                </div>
              </div>
            </motion.div>
          </div>
          <motion.div
            className="product__comments__sendComment"
            style={{ opacity: 0 }}
            variants={fadeIn("up", 1.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.7 }}
          >
            <input type="text" placeholder=" نظر خودتو بگو ... " />
            <HiArrowUpCircle className="product__comments__sendComment___icon" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
