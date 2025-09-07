import React from "react";
import "./TableOfTwo.css";

export default function TableTwo({number , booked}) {
  return (
   <div className="TableTwo Table__items">
      <div className="TableTwo__table">
        {" "}
        <span> میز شماره {number} </span> <span> 2 نفره </span>{" "}
        <span className="TableTwo__booked"> {booked} </span>
      </div>
      <div className="TableTwo__chair TableTwo__chair-1 Table__item"></div>
      <div className="TableTwo__chair TableTwo__chair-2 Table__item"></div>
      {/* <div class="TableTwo__chair TableTwo__chair-3 Table__item"></div>
      <div class="TableTwo__chair TableTwo__chair-4 Table__item"></div> */}
    </div>
  );
}
