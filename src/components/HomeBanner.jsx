import React from "react";
import Slider from "react-slick";

import SlickArrowPrev from "./slick/SlickArrowPrev";
import SlickArrowNext from "./slick/SlickArrowNext";
import { BANNER_DATA } from "../utils/constants";

export default function HomeBanner() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SlickArrowNext />,
    prevArrow: <SlickArrowPrev />,
  };
  return (
    <Slider {...settings}>
      {BANNER_DATA.map(({ id, src, alt }) => (
        <div key={id}>
          <img
            src={src}
            alt={alt}
            loading={id === 1 ? "eager" : "lazy"}
            style={{ width: "100%", display: "block" }}
          />
        </div>
      ))}
    </Slider>
  );
}
