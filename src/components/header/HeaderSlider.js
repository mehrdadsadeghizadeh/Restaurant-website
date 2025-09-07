import React from "react";

export default function HeaderSlider({img , name , star , color}) {
  return (
    <>
      <div className={`header-slider__box ${color}`}>
        <img src={img} />
        <p> {name} </p>
        <div className="stars">
          <span>
           
            {star} <i className="star"></i>
          </span>
        </div>
      </div>
    </>
  );
}
