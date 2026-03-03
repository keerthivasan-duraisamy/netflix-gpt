import React from "react";

const PlpBanner = ({ title }) => {
  return (
    <div className="bg-black p-32 mb-5">
      <h1 className="text-white uppercase font-bold text-2xl text-center">
        {title}
      </h1>
    </div>
  );
};

export default PlpBanner;
