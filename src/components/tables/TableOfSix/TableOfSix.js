import React, { useRef } from "react";
import "./TableOfSix.css";

export default function TableOfSix({ number , booked }) {
  return (
    <div className="TableOfSix Table__items">
      <div className="TableOfSix__table">
        {" "}
        <span> میز شماره {number} </span> <span> 6 نفره </span>{" "}
        <span className="TableOfSix__booked"> {booked} </span>{" "}
      </div>
      <div className="TableOfSix__chair TableOfSix__chair-1 Table__item"></div>
      <div className="TableOfSix__chair TableOfSix__chair-2 Table__item"></div>
      <div className="TableOfSix__chair TableOfSix__chair-3 Table__item"></div>
      <div className="TableOfSix__chair TableOfSix__chair-4 Table__item"></div>
      <div className="TableOfSix__chair TableOfSix__chair-5 Table__item"></div>
      <div className="TableOfSix__chair TableOfSix__chair-6 Table__item"></div>
    </div>
  );
}
