import React, { Component } from "react";
import Slider from "react-slick";

export default function SlickArrowPrev(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        background: "black",
        zIndex: "9",
        left: "25px",
      }}
      onClick={onClick}
    />
  );
}
