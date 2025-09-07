import React, { useEffect, useState } from "react";
import "./Menu.css";

import productsList from "../../productsList";

import { FaBowlFood } from "react-icons/fa6";
import { GiBowlOfRice } from "react-icons/gi";
import { GiBarbecue } from "react-icons/gi";
import { GiFoodChain } from "react-icons/gi";
import { LuSalad } from "react-icons/lu";
import { LuPizza } from "react-icons/lu";
import { BiSolidDrink } from "react-icons/bi";
import { GrIceCream } from "react-icons/gr";
import { LuSandwich } from "react-icons/lu";
import { FaRegEye } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

export default function Menu() {
  const [products, setProducts] = useState([]);
  const [categorey, setCategorey] = useState("all");

  useEffect(() => {
    setProducts(productsList);
  });

  return (
    <div className="container">
      <div className="Menu">
        <div className="Menu__title">
          <div>
            دسته بندی
            <br />
            <p>از لذیذ ترین غذاهای ما لذت به برید.</p>
          </div>
          {/* <div>
            <button>
              فیلتر قیمت
            </button>
          </div> */}
        </div>
        <div className="Menu__list">
          <span
            onClick={() => setCategorey("all")}
            className={`${categorey == "all" ? "selected_category" : ""}`}
          >
            همه <FaBowlFood className="Menu__list___icon" />
          </span>

          <span
            onClick={() => setCategorey("rice")}
            className={`${categorey == "rice" ? "selected_category" : ""}`}
          >
            سینی برنج <GiBowlOfRice className="Menu__list___icon" />
          </span>
          <span
            onClick={() => setCategorey("barbecue")}
            className={`${categorey == "barbecue" ? "selected_category" : ""}`}
          >
            کباب <GiBarbecue className="Menu__list___icon" />
          </span>
          <span
            onClick={() => setCategorey("fish")}
            className={`${categorey == "fish" ? "selected_category" : ""}`}
          >
            ماهی <GiFoodChain className="Menu__list___icon" />
          </span>
          <span
            onClick={() => setCategorey("salad")}
            className={`${categorey == "salad" ? "selected_category" : ""}`}
          >
            سالات <LuSalad className="Menu__list___icon" />
          </span>
          <span
            onClick={() => setCategorey("pizza")}
            className={`${categorey == "pizza" ? "selected_category" : ""}`}
          >
            پیتزا <LuPizza className="Menu__list___icon" />
          </span>
          <span
            onClick={() => setCategorey("drink")}
            className={`${categorey == "drink" ? "selected_category" : ""}`}
          >
            نوشیدنی <BiSolidDrink className="Menu__list___icon" />
          </span>
          <span
            onClick={() => setCategorey("ice cream")}
            className={`${categorey == "ice cream" ? "selected_category" : ""}`}
          >
            بستنی <GrIceCream className="Menu__list___icon" />
          </span>
          <span
            onClick={() => setCategorey("Henburger")}
            className={`${categorey == "Henburger" ? "selected_category" : ""}`}
          >
            هنبرگر <LuSandwich className="Menu__list___icon" />
          </span>
        </div>
        <div className="Menu__foods">
          {categorey == "all"
            ? products.map((pro) => (
                <div className="Menu__foods-box" key={pro.id}>
                  <img src={pro.img} />
                  <div className="Menu__foods__box__Information">
                    <div className="Menu__foods__box__Information__name">
                      <p className="Menu__foods-box__name"> {pro.name} </p>
                      <p className="Menu__foods-box__text">
                        زمان پخت
                        {pro.description}{" "}
                      </p>
                    </div>
                    <div className="Menu__foods__box__Information__star">
                      {pro.star} <div className="star"></div>
                    </div>
                  </div>
                  <div className="Menu__foods-box__PriceAndShoppingCart">
                    <Link to={`/product/${pro.grouping}/${pro.id}`}>
                      <div>
                        <FaRegEye className="Menu__foods-box__PriceAndShoppingCart__icon" />{" "}
                      </div>{" "}
                    </Link>
                    <p>
                      <span> {pro.price.toLocaleString()} </span> تومان{" "}
                    </p>
                  </div>
                </div>
              ))
            : products
                .filter((pro) => pro.grouping == categorey)
                .map((pro) => (
                  <div className="Menu__foods-box">
                    <img src={pro.img} />
                    <div className="Menu__foods__box__Information">
                      <div className="Menu__foods__box__Information__name">
                        <p className="Menu__foods-box__name"> {pro.name} </p>
                        <p className="Menu__foods-box__text">
                          {" "}
                          {pro.description}{" "}
                        </p>
                      </div>
                      <div className="Menu__foods__box__Information__star">
                        {pro.star} <div className="star"></div>
                      </div>
                    </div>
                    <div className="Menu__foods-box__PriceAndShoppingCart">
                      <Link to={`/product/${pro.grouping}/${pro.id}`}>
                        {" "}
                        <div>
                          <FaRegEye className="Menu__foods-box__PriceAndShoppingCart__icon" />
                        </div>{" "}
                      </Link>
                      <p>
                        <span> {pro.price.toLocaleString()} </span> تومان{" "}
                      </p>
                    </div>
                  </div>
                ))}
        </div>
      </div>
    </div>
  );
}
