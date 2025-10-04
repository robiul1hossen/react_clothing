import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const LatestCollection = () => {
  const [latest, setLatest] = useState([]);
  const navigate = useNavigate();
  const handleDetails = (id) => {
    navigate(`collection/details/${id}`);
  };

  useEffect(() => {
    const loadData = async () => {
      const res = await fetch("./products.json");
      const data = await res.json();
      const latestProducts = data.slice(0, 10);
      setLatest(latestProducts);
    };
    loadData();
  }, []);
  // console.log(latest);
  return (
    <>
      <div className="flex justify-center">
        <div>
          <h2 className="text-xl md:text-3xl font-medium flex gap-2 mt-16 justify-center">
            <span className="text-[#707070]">LATEST </span>{" "}
            <span className="text-[#171717]">COLLECTIONS</span>
            <span>
              <hr className="w-10 border-t-2 mt-[18px]" />
            </span>
          </h2>
          <p className="mt-6 text-[#868686] md:text-lg w-3/4 md:w-full">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7 lg:grid-cols-5">
        {latest.map((product) => (
          <div
            onClick={() => handleDetails(product.id)}
            key={product.id}
            className="mt-10 cursor-pointer">
            <img
              className="hover:scale-110 duration-500"
              src={product.img}
              alt=""
            />
            <h2 className="text-sm font-semibold mt-5">{product.name}</h2>
            <p className="font-medium">${product.price}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default LatestCollection;
