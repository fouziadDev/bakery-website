import React from "react";
import logo from "../assets/logo.svg";
import "../css/Home.css";

const Home = () => {
  return (
    <div className="home">
      <nav>
        <div id="logo">
          <img src={logo} alt="logo" />
        </div>
        <div id="menu">
          <ul>
            <li id="brown">Home</li>
            <li>Blog</li>
            <li>Contact Us</li>
            <li>Services</li>
          </ul>
        </div>
      </nav>
      <div id="Hero">
        <p id="smallText">Delicious Cafe</p>
        <p id="bigText">
          Sweet Treats, <br /> Perfect Eats
        </p>
        <div id="click">
          <button id="shopNow">Shop Now</button>
          <button id="learnMore">Learn More</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
