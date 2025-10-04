import { Star } from "lucide-react";
import { useState } from "react";
import { useLoaderData, useOutletContext } from "react-router";

const ClothDetails = () => {
  const { handleCart } = useOutletContext();

  const data = useLoaderData();
  const [size, setSize] = useState("");

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-10 md:gap-12">
        <div>
          <img src={data.img} alt="" className="h-full md:h-[550px]" />
        </div>
        <div>
          <h2 className="font-medium text-4xl text-[#3D3D3D]">{data.name}</h2>
          <div className="flex gap-1 mt-3 mb-6">
            <Star className="text-yellow-500 fill-yellow-500" />
            <Star className="text-yellow-500 fill-yellow-500" />
            <Star className="text-yellow-500 fill-yellow-500" />
            <Star className="text-yellow-500 fill-yellow-500" />
            <p className="ml-2 ">({data?.rating})</p>
          </div>
          <p className="text-3xl font-medium">${data.price}</p>
          <p className="text-[#555555] mt-7">{data.description}</p>
          <div>
            <h2 className="text-[#656565] text-xl font-semibold mt-11 mb-[50px]">
              Select Size
            </h2>
            <div className="flex gap-3 ">
              {data.sizes.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  key={index}
                  className={`${
                    size === item ? "bg-black text-white" : ""
                  } border border-slate-400 px-2 py-1 w-[45px] text-center text-[#1D1D1D] cursor-pointer`}>
                  {item}
                </button>
              ))}
            </div>
            <button
              onClick={() => handleCart(data, size)}
              className="text-white bg-black px-10 py-3 font-semibold mt-16 cursor-pointer">
              Add To Cart
            </button>
            <hr className="w-full border-t-1 border-slate-300 mt-10 mb-5" />
          </div>
          <div>
            {data.features.map((f, i) => (
              <p key={i} className="text-[#555555] mb-2">
                {f}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClothDetails;
