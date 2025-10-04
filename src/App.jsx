import React, { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { Outlet } from "react-router";
import Swal from "sweetalert2";

const App = () => {
  const [cart, setCart] = useState([]);
  const handleCart = (product, size) => {
    product.selectedSize = size;
    if (product.selectedSize === false) {
      alert("size not selected");
      return;
    }
    Swal.fire({
      title: "Product Added to Cart!",
      icon: "success",
      draggable: true,
    });
    setCart((prev) => [...prev, product]);
  };
  const handelDeleteCart = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          text: "Product has been deleted.",
          icon: "success",
        });
        const remaining = cart.filter((item) => item.id !== id);
        setCart(remaining);
      }
    });
  };

  return (
    <div className="max-w-11/12 mx-auto">
      <Navbar cart={cart} />
      <Outlet context={{ handleCart, cart, handelDeleteCart }} />
      <Footer />
    </div>
  );
};

export default App;
