import React from "react";
import { Link, useLocation } from "react-router-dom";

const BreadCrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <nav aria-label="breadcrumb" className="max-w-[1280px] mx-auto my-5">
      <ol style={{ display: "flex", listStyle: "none", gap: "8px" }}>
        <li>
          <Link to="/">Home</Link>
        </li>
        {pathnames.map((value, index) => {
          const last = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;

          return last ? (
            <li key={to} aria-current="page" className="capitalize">
              {" > "}
              {value}
            </li>
          ) : (
            <li key={to} className="capitalize">
              {"> "} <Link to={to}>{value}</Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default BreadCrumbs;
