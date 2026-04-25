import React from "react";
import "../stylesheets/home.css";
import Header from "../components/Header";

const tags = [
  "All",
  "New to you",
  "Music",
  "Gaming",
  "Coding",
  "Live",
  "Cricket",
  "Markets",
];

const Home = () => {
  return (
    <div className="page home-page">
      <Header />
      <div className="tag-chips">
        <span className="tag-chip icon-chip">
          <i class="ri-safari-line"></i>
        </span>
        {tags.map((tag) => (
          <span key={tag} className="tag-chip">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Home;
