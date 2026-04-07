import React from "react";
import "../stylesheets/header.css";
import yt_logo from "../assets/youtube.png";
import yt_wordmark from "../assets/yt-wordmark.png";

const Header = () => {
  return (
    <header>
      <div className="logo">
        <img className="logo-img" src={yt_logo} alt="" />
        <img className="wordmark-img" src={yt_wordmark} alt="" />
      </div>
      <nav className="head-nav">
        <ul>
          <li>
            <a href="">
              <i class="ri-cast-line"></i>
            </a>
          </li>
          <li>
            <a href="">
              <i class="ri-notification-2-line"></i>
            </a>
          </li>
          <li>
            <a href="">
              <i class="ri-search-line"></i>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
