import React from "react";
import { NavLink } from "react-router-dom";
import "../stylesheets/navbar.css";
import yt_def_dp from "../assets/yt-def-dp.jpg";

const Navbar = () => {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" className="nav-link">
        <i class="ri-home-4-line"></i>
        <span>Home</span>
      </NavLink>
      <NavLink to="/shorts" className="nav-link">
        <i class="ri-play-circle-line"></i>
        <span>Shorts</span>
      </NavLink>
      <NavLink to="/create" className="nav-link create-btn">
        <i class="ri-add-large-line"></i>
      </NavLink>
      <NavLink to="/subs" className="nav-link">
        <i class="ri-play-list-2-line"></i>
        <span>Subscriptions</span>
      </NavLink>
      <NavLink to="/user" className="nav-link">
        {/* <i class="ri-user-line"></i> */}
        <img className="user-dp" src={yt_def_dp} alt="user dp" />
        <span>You</span>
      </NavLink>
    </nav>
  );
};

export default Navbar;
