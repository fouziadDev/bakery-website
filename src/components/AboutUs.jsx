import React from "react";
import "../css/AboutUs.css";

const AboutUs = () => {
  return (
    <div className="aboutUs">
      <div className="information">
        <h4 id="big">About Us</h4>
        <p id="smallText">
          Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum
          lorem. Morbi convallis.
        </p>
        <button id="readMore">Read More</button>
      </div>
    </div>
  );
};

export default AboutUs;
