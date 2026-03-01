import React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import cake1 from "../assets/cake1.jpg";
import cake2 from "../assets/cake2.jpg";
import cake3 from "../assets/cake3.jpg";
import cake4 from "../assets/cake4.jpg";
import cake5 from "../assets/cake5.jpg";
import cake6 from "../assets/cake6.jpg";
import muffin1 from "../assets/muffin1.jpg";
import muffin2 from "../assets/muffin2.jpg";
import muffin3 from "../assets/muffin3.jpg";
import muffin4 from "../assets/muffin4.jpg";
import muffin5 from "../assets/muffin5.jpg";
import muffin6 from "../assets/muffin6.jpg";
import croissant1 from "../assets/croissant1.jpg";
import croissant2 from "../assets/croissant2.jpg";
import croissant3 from "../assets/croissant3.jpg";
import croissant4 from "../assets/croissant4.jpg";
import croissant5 from "../assets/croissant5.jpg";
import croissant6 from "../assets/croissant6.jpg";
import bread1 from "../assets/bread1.jpg";
import bread2 from "../assets/bread2.jpg";
import bread3 from "../assets/bread3.jpg";
import bread4 from "../assets/bread4.jpg";
import bread5 from "../assets/bread5.jpg";
import bread6 from "../assets/bread6.jpg";

import "../css/Explore.css";

const images = {
  Cake: [cake1, cake2, cake3, cake4, cake5, cake6],
  Muffins: [muffin1, muffin2, muffin3, muffin4, muffin5, muffin6],
  Bread: [bread1, bread2, bread3, bread4, bread5, bread6],
  Croissant: [
    croissant1,
    croissant2,
    croissant3,
    croissant4,
    croissant5,
    croissant6,
  ],
};

const Explore = () => {
  const [activeCategory, setActiveCategory] = useState("Cake");

  return (
    <div className="explore">
      <h2 className="title"> Explore More </h2>
      <div className="menu">
        {Object.keys(images).map((category) => (
          <button
            key={category}
            className={activeCategory === category ? "active" : ""}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          className="grid"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {images[activeCategory].map((img) => (
            <div className="model" key={img}>
              <img src={img} alt="" />
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Explore;
