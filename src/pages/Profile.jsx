import React from "react";
import { useSelector } from "react-redux";
import Header from "../components/Header";

const Account = () => {
  const userLogged = JSON.parse(localStorage.getItem("userInfo"));
  const user =
    useSelector((store) => {
      return store.user;
    }) || userLogged;

  const { displayName, photoURL, email } = user;

  return (
    <>
      <Header />
      <div className="border p-3 my-4 mx-auto max-w-4xl">
        <h1 className="m-4 text-center font-bold text-3xl">
          Welcome, {displayName}
        </h1>
        <img src={photoURL} alt="profile" />
        <p>Email: {email}</p>
      </div>
    </>
  );
};

export default Account;
