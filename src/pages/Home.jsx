import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ThemeProvider, useTheme } from "../context/ThemeProvider";
import Header from "../components/Header";
import HomeBanner from "../components/HomeBanner";
import useFetchProducts from "../hooks/useFetchProducts";

const Home = () => {
  const { theme, toggleTheme } = useTheme();
  const themeColor = theme === "light" ? "bg-red-200" : "bg-red-500";

  const { products } = useFetchProducts();
  console.log(products);

  return (
    <>
      <Header />
      <HomeBanner />
      <article className={`${themeColor} mx-4 mt-4 p-6`}>
        <div className="info-txt">
          <h2>
            Experience the height of fashion with our exquisite designer pieces.
          </h2>
          <p>
            Where style, sophistication, exclusivity is the forefront of our
            collection. Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Repellat quaerat nostrum quia nam earum, libero, expedita impedit
            delectus provident quo eveniet.
          </p>
        </div>
        <button
          className="explore-clothing_btn"
          onClick={() => {
            toggleTheme();
          }}
        >
          <Link to="/">Discover Our Products</Link>
        </button>
      </article>
    </>
  );
};

export default Home;
