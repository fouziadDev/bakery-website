import React from "react";
import "../css/Footerr.css";
import logo from "../assets/logo.svg";
import facebook from "../assets/facebook.png";
import pinterest from "../assets/pinterest.png";
import whatsapp from "../assets/whatsapp.png";
import instagram from "../assets/instagram.png";

const Footerr = () => {
  return (
    <>
      <div id="global">
        <div className="follow">
          <img id="img-logo" src={logo} alt="logo" />
          <div id="socialMedia">
            <p>Follow us</p>
            <ul>
              <li>
                <img src={facebook}></img>
              </li>
              <li>
                <img src={pinterest}></img>
              </li>
              <li>
                <img src={whatsapp}></img>
              </li>
              <li>
                <img src={instagram}></img>
              </li>
            </ul>
          </div>
        </div>
        <div className="bloc">
          <div id="about">
            <h4>About Us</h4>
            <ul>
              <li>456 789-12301</li>
              <li>info@modrino.co.uk</li>
              <li>South 13th street</li>
              <li>New york America</li>
            </ul>
          </div>
          <div id="explore">
            <h4>Explore</h4>
            <ul>
              <li>Home</li>
              <li>Blog</li>
              <li>Contact Us</li>
              <li>Services</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footerr;
