import React from "react";
import { useOutletContext } from "react-router";
import CartDetails from "./CartDetails";

const Cart = () => {
  const { cart } = useOutletContext();
  // console.log(cart);

  return (
    <div>
      <div>
        <h2 className="text-3xl font-medium flex gap-2 mt-16">
          <span className="text-[#707070]">Your</span>{" "}
          <span className="text-[#171717]">Cart</span>
          <span>
            <hr className="w-10 border-t-2 mt-[18px]" />
          </span>
        </h2>
      </div>
      <div>
        {cart.map((item) => (
          <CartDetails key={item.id} item={item} />
        ))}
      </div>
      <div className="md:grid grid-cols-2">
        <div className="w-full"></div>
        <div className="w-full">
          <h2 className="text-3xl font-medium flex gap-2 mt-16">
            <span className="text-[#707070]">Cart</span>{" "}
            <span className="text-[#171717]">Total</span>
            <span>
              <hr className="w-10 border-t-2 mt-[18px]" />
            </span>
          </h2>
          <div className="flex justify-between items-center">
            <p className="font-medium mt-6">SubTotal</p>
            <p>$100</p>
          </div>
          <span>
            <hr className="w-full border-t-1 border-slate-300 my-3" />
          </span>
          <div className="flex justify-between items-center">
            <p className="font-medium">Shipping Fee</p>
            <p className="font-medium">$10</p>
          </div>
          <span>
            <hr className="w-full border-t-1 border-slate-300 my-3" />
          </span>
          <div className="flex justify-between items-center">
            <p className="font-semibold">Total</p>
            <p className="font-semibold">$110</p>
          </div>
          <div className="text-right">
            <button className="text-white bg-black px-10 py-3 font-semibold mt-8 cursor-pointer ">
              Proceed To CheckOut
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
