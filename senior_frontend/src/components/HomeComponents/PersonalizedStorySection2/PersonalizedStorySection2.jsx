import React, { useState } from "react";
import "./PersonalizedStorySection2.css";

// IMPORT IMAGES
import beforeImg from "../../../assets/images/before.jpg";
import afterImg from "../../../assets/images/after.jpg";
import childImg from "../../../assets/images/child.jpg";



export default function PersonalizedStorySection() {
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <section className="personalized-section">
      <div className="personalized-container">

        {/* LEFT SIDE */}
        <div className="personalized-left">
          <div className="child-avatar">
            <img src={childImg} alt="Child" />
          </div>

          <h2>Your Child Becomes the Hero</h2>
        

          <button className="personalized-btn">
            Create My Story
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="personalized-right">
          <div className="comparison-slider">

            <div className="images-container">
              <img
                src={beforeImg}
                alt="Before"
                className="comparison-image before-image"
              />

              <img
                src={afterImg}
                alt="After"
                className="comparison-image after-image"
                style={{
                  clipPath: `inset(0 ${100 - sliderValue}% 0 0)`
                }}
              />
            </div>

            {/* SLIDER */}
            <div className="slider-control">
              <div
                className="slider-line"
                style={{ left: `${sliderValue}%` }}
              />

              <div
                className="slider-handle"
                style={{ left: `${sliderValue}%` }}
              >
                ⇆
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={(e) => setSliderValue(e.target.value)}
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
