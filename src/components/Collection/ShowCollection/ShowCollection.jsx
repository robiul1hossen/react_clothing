import React from "react";
import { useNavigate } from "react-router";

const ShowCollection = ({ collection }) => {
  const { name, price, img, id } = collection;
  const navigate = useNavigate();

  const handleDetails = (id) => {
    navigate(`details/${id}`);
  };

  return (
    <>
      <div onClick={() => handleDetails(id)} className="mt-10 cursor-pointer">
        <img className="hover:scale-110 duration-500" src={img} alt="" />
        <h2 className="text-sm font-semibold mt-5">{name}</h2>
        <p className="font-medium">${price}</p>
      </div>
    </>
  );
};

export default ShowCollection;
