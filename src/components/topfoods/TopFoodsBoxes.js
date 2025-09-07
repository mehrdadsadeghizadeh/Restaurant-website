import React from "react";
import ReactCurvedText from "react-curved-text";

export default function TopFoodsBoxes({ chefImg, foodImg, star, text }) {
  return (
    <>
      {" "}
      <div className="TopFoods-slider__box">
        <div className="TopFoods-slider__box__leafOny"></div>
        <div className="TopFoods-slider__box__leafTow"></div>
        <div className="TopFoods-slider__box__leafThree"></div>
        <div className="TopFoods-slider__box__images">
          <img className="TopFoods-slider__box__chef" src={chefImg} />
          <img className="TopFoods-slider__box__food" src={foodImg} />
          <div className="TopFoods-slider__box__stars">
            <span>
              {star}
              <i className="TopFoods-slider__box__star"></i>
            </span>
          </div>
        </div>
        <ReactCurvedText
          width={300}
          height={74}
          cx={140}
          cy={24}
          rx={100}
          ry={15}
          startOffset={200}
          reversed={false}
          text={text}
          textProps={{ style: { fontSize: 18 } }}
          textPathProps={{ fill: "white" }}
          tspanProps={null}
          ellipseProps={null}
          svgProps={null}
        />
      </div>
    </>
  );
}
