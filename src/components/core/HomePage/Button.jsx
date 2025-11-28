
import React from "react";
import { Link } from "react-router-dom";

const Button = ({ children, active, linkTo }) => {
  return (
    <Link to={linkTo}>
      <div
        className={`text-center text-[13px] px-6 py-3 rounded-md font-bold ${
          active ? "bg-yellow-50 text-black" : "bg-richblack-600 text-white"
        } hover:scale-95 transition-all duration-200 cursor-pointer`}
      >
        {children}
      </div>
    </Link>
  );
};

export default Button;

