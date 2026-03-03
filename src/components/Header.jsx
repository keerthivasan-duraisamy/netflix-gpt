import logo from "../assets/logo_rucci.svg";
import search_icon from "../assets/search-button.svg";
import account_icon from "../assets/account.svg";
import cart_icon from "../assets/shopping-cart.svg";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import CartModal from "./CartModal";
import { useState } from "react";
import { removeItem } from "../utils/cartSlice";

const Header = () => {
  const user = useSelector((store) => store.user);
  const cart = useSelector((store) => store.cart);
  const [isOpen, setIsOpen] = useState(false);
  const [quantity, setQuantity] = useState(0);
  const dispatch = useDispatch();
  function onClose() {
    setIsOpen(false);
  }
  function handleRemoveItem(id) {
    dispatch(removeItem(id));
  }
  return (
    <header className="flex sticky bg-white top-0 w-full justify-around items-center gap-2 bg-gradient-to-to-b from-black/70 to-black/0 py-4 px-9 border-b border-inherit z-10">
      <h1>
        <Link to="/">
          <img src={logo} alt="Logo" className="max-w-40" />
        </Link>
      </h1>
      <nav className="primary_nav flex flex-wrap justify-center items-center gap-5">
        <ul className="contents text-lg font-bold uppercase">
          <li>
            <Link to="/product/all">All</Link>
          </li>
          <li>
            <Link to="/product/beauty">Beauty</Link>
          </li>
          <li>
            <Link to="/product/furniture">Furniture</Link>
          </li>
          <li>
            <Link to="/product/fragrances">Fragnance</Link>
          </li>
          <li>
            <Link to="/product/smartphones">Smartphones</Link>
          </li>
          <li>
            <Link to="/product/womens-dresses">Womens Dresses</Link>
          </li>
        </ul>
      </nav>
      <nav className="secondary_nav flex justify-center items-center gap-5">
        <ul className="contents text-lg font-bold uppercase">
          <li>
            <img src={search_icon} alt="search" className="max-w-5" />
          </li>
          <li>
            <Link to="/login">
              <img src={account_icon} alt="Account" className="max-w-5" />
            </Link>
          </li>
          <li className="relative">
            <button
              onClick={() => {
                setIsOpen(true);
              }}
            >
              <img src={cart_icon} alt="Cart" className="max-w-5" />
            </button>
            <span className="absolute top-0 -right-3.5 bg-black text-white rounded-full w-[13px] h-[13px] flex items-center justify-center p-[2px] text-[10px] leading-none">
              {cart.items.length}
            </span>
          </li>
        </ul>
      </nav>
      <CartModal
        isOpen={isOpen}
        onClose={onClose}
        handleRemoveItem={handleRemoveItem}
      />
    </header>
  );
};

export default Header;
