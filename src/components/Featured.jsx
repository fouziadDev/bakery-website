import React from "react";
import "../css/Featured.css";
import treat1 from "../assets/treat1.png";
import treat2 from "../assets/treat2.png";
import treat3 from "../assets/treat3.png";

const Featured = () => {
  const data = [
    {
      name: "Puff Pastry",
      price: "$15.00",
      picture: treat1,
    },
    {
      name: "Doughnuts",
      price: "$8.00",
      picture: treat2,
    },
    {
      name: "Brownies",
      price: "$10.00",
      picture: treat3,
    },
  ];
  return (
    <div className="featured">
      <p id="text">Featured Treats</p>
      <div id="treats">
        {data.map((treat, index) => {
          return (
            <div className="fiche" key={index}>
              <img
                id="content"
                src={treat.picture}
                alt={treat.name}
                style={{
                  width: "360px",
                  height: "356px",
                  cursor: "pointer",
                }}
              />
              <div id="detail">
                <p id="name">{treat.name}</p>
                <p id="cost">{treat.price}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Featured;
