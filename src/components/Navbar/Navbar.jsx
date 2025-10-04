import { Handbag, Search, User } from "lucide-react";
import { Link, NavLink } from "react-router";
import "./Navbar.css";
const Navbar = ({ cart }) => {
  return (
    <>
      <div className="md:flex justify-between items-center mt-7">
        <div>
          <h1 className="font-bold text-2xl ">React Clothing</h1>
        </div>

        <div className="md:flex justify-between items-center md:gap-10 ">
          <NavLink to="/" className="font-medium">
            Home
          </NavLink>
          <NavLink to="/collection" className="font-medium">
            Collection
          </NavLink>
          <NavLink to="/about" className="font-medium">
            About
          </NavLink>
          <NavLink to="/contact" className="font-medium">
            Contact
          </NavLink>
        </div>
        <div className="md:flex justify-between items-center md:gap-6 text-right">
          <span className="font-medium">
            <Search />
          </span>
          <span className="font-medium cursor-pointer">
            <User />
          </span>
          <Link to={"/cart"}>
            <span className="font-medium  cursor-pointer md:relative">
              <Handbag className="" />
              <span className="md:absolute top-[10px] left-[-10px] text-white h-[15px] w-[15px] bg-black rounded-full flex justify-center items-center text-[12px]">
                <span className="mt-[1px] text-[10px]"> {cart.length}</span>
              </span>
            </span>
          </Link>
        </div>
      </div>
      <hr className="w-full border-t-1 border-slate-300 my-5" />
    </>
  );
};

export default Navbar;
