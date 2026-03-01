import React from "react";
import "../css/Products.css";
import marble from "../assets/marble.png";
import one from "../assets/1.png";
import two from "../assets/2.png";
import three from "../assets/3.png";
import four from "../assets/4.png";
import five from "../assets/5.png";
import six from "../assets/6.png";
import info from "../assets/info.png";

const Products = () => {
  const items = [
    {
      name: "Belgian Waffle Bites",
      price: "$6.00",
      picture: one,
      width: "226px",
      height: "223px",
      left: "70px",
      top: "20px",
    },
    {
      name: `Danish Pastry
      with Berries`,
      price: "$5.50",
      picture: two,
      width: "290px",
      height: "220px",
      left: "30px",
      top: "20px",
    },
    {
      name: "Baguette",
      price: "$4.00",
      picture: three,
      width: "306.73px",
      height: "200px",
      left: "30px",
      top: "20px",
    },
    {
      name: "Rustic Round Bread",
      price: "$3.00",
      picture: four,
      left: "70px",
      top: "20px",
    },
    {
      name: "Sliced round Bread",
      price: "$8.00",
      picture: five,
      left: "70px",
      top: "30px",
    },
    {
      name: "Sesame Bread Roll",
      price: "$1.20",
      picture: six,
      left: "50px",
      top: "20px",
    },
  ];
  return (
    <div id="main">
      <h4>Top Products</h4>
      <div id="products">
        {items.map((item, index) => {
          return (
            <div className="card" key={index}>
              <img id="background" src={marble} alt="black marble" />
              <img
                id="content"
                src={item.picture}
                alt={item.name}
                style={{
                  width: item.width,
                  height: item.height,
                  top: item.top,
                  left: item.left,
                }}
              />
              <div id="info">
                <p id="price">{item.price}</p>
                <p id="name">{item.name}</p>
              </div>
              <div id="choice">
                <button id="icon">
                  <img src={info} alt="info icon"></img>
                </button>
                <button id="add">Add</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
