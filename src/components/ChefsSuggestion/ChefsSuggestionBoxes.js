import React from "react";
import { FaRegEye } from "react-icons/fa";
import { Link } from "react-router-dom";


export default function ChefsSuggestionBoxes({ img, name, text, price , id , grouping}) {
  return (
    <>
    
      <div className="ChefsSuggestion-box">
        <img src={img} />
        <p className="ChefsSuggestion-box__name"> {name} </p>
        <p className="ChefsSuggestion-box__text"> {text} </p>
        <div className="ChefsSuggestion-box__PriceAndShoppingCart">
          <Link to={`/product/${grouping}/${id}`}>
            <div>
              <FaRegEye className="ChefsSuggestion-box__PriceAndShoppingCart__icon" />
            </div>
          </Link>
          <p>
            {" "}
            <span> {price.toLocaleString()} </span> تومان{" "}
          </p>
        </div>
      </div>
      
    </>
  );
}
