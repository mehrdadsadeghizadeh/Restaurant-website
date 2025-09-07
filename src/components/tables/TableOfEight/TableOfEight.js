import React from "react";
import "./TableOfEight.css";

export default function TableOfEight({number , booked}) {
  return (
    <div className="TableOfEight Table__items">
      <div className="TableOfEight__table">
        {" "}
        <span> میز شماره {number} </span> <span> 8 نفره </span>{" "}
        <span className="TableOfEight__booked"> {booked} </span>{" "}
      </div>
      <div className="TableOfEight__chair TableOfEight__chair-1 Table__item"></div>
      <div className="TableOfEight__chair TableOfEight__chair-2 Table__item"></div>
      <div className="TableOfEight__chair TableOfEight__chair-3 Table__item"></div>
      <div className="TableOfEight__chair TableOfEight__chair-4 Table__item"></div>
      <div className="TableOfEight__chair TableOfEight__chair-5 Table__item"></div>
      <div className="TableOfEight__chair TableOfEight__chair-6 Table__item"></div>
      <div className="TableOfEight__chair TableOfEight__chair-7 Table__item"></div>
      <div className="TableOfEight__chair TableOfEight__chair-8 Table__item"></div>
    </div>
  );
}
