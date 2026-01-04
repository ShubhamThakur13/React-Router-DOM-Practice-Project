import React from "react";
import { NavLink, useNavigate } from "react-router-dom";


const Navbar = () => {
  return (
    <div className="navbar flex justify-between p-10 items-center">
      <div className="top text-black">
        <h1 className="text-3xl">
          <NavLink to="/">
            BridgeAI<sup>tm</sup>
          </NavLink>
        </h1>
      </div>

      <div className="middle flex gap-3 text-gray-500 border-0 p-5 rounded-4xl bg-white items-center">
        <NavLink
          to="/Mission"
          style={({ isActive, isPending }) => ({
            color: isActive ? "Black" : isPending ? "blue" : "grey",
          })}
        >
          Mission
        </NavLink>
        <NavLink
          to="/HowitWorks"
          style={({ isActive, isPending }) => ({
            color: isActive ? "Black" : isPending ? "blue" : "grey",
          })}
        >
          How it Works
        </NavLink>
        <NavLink
          to="/Pricing"
          style={({ isActive, isPending }) => ({
            color: isActive ? "Black" : isPending ? "blue" : "grey",
          })}
        >
          Pricing
        </NavLink>

        <div className="second-part ml-4">
          <NavLink to= '/Demo' className="bg-black py-2 rounded-3xl px-2 text-white " href="">
            Book a Demo
          </NavLink>
        </div>
      </div>

      <div className="bottom text-gray-400 flex gap-4">
        <p>New Account</p>
        <p>Login</p>
      </div>
    </div>
  );
};

export default Navbar;
