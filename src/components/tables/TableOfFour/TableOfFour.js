import React, { useEffect, useRef } from "react";
import "./TableOfFour.css";

export default function TableOfFour({ number , booked }) {
  return (
    <div className="TableOfFour Table__items">
      <div className="TableOfFour__table">
        {" "}
        <span> میز شماره {number} </span> <span> 4 نفره </span>{" "}
        <span className="TableOfFour__booked"> {booked} </span>
      </div>
      <div className="TableOfFour__chair TableOfFour__chair-1 Table__item"></div>
      <div className="TableOfFour__chair TableOfFour__chair-2 Table__item"></div>
      <div className="TableOfFour__chair TableOfFour__chair-3 Table__item"></div>
      <div className="TableOfFour__chair TableOfFour__chair-4 Table__item"></div>
    </div>
  );
}
