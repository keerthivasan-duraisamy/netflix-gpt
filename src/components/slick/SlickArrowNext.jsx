import React, { Component } from "react";
import Slider from "react-slick";

export default function SlickArrowNext(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        background: "black",
        zIndex: "9",
        right: "25px",
      }}
      onClick={onClick}
    />
  );
}
