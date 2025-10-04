import { Trash2 } from "lucide-react";
import { useOutletContext } from "react-router";

const CartDetails = ({ item }) => {
  const { handelDeleteCart } = useOutletContext();
  return (
    <>
      <div>
        <hr className="w-full border-t-1 border-slate-300 mt-6" />
        <div className="flex justify-between items-center ">
          <div>
            <div className="flex gap-2 items-center">
              <div>
                <img
                  className="w-[100px] h-[110px] mt-4"
                  src={item.img}
                  alt=""
                />
              </div>
              <div>
                <h2>{item.name}</h2>
                <div className="flex items-center mt-1 gap-5">
                  <p>${item.price}</p>
                  <p className="border border-slate-400 px-2 py-1 w-[45px] text-center text-[#1D1D1D]">
                    {item.selectedSize}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <input
              type="number"
              name=""
              id=""
              className="w-1/3 outline outline-slate-300 px-3 py-2 rounded-xl"
            />
          </div>
          <div
            onClick={() => handelDeleteCart(item.id)}
            className="cursor-pointer">
            <Trash2 />
          </div>
        </div>
      </div>
    </>
  );
};

export default CartDetails;
