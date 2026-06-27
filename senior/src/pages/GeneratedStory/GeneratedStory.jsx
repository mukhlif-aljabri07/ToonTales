import React, { useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./GeneratedStory.css";
import { useCart } from "../../context/CartContext";

import cover from "../../assets/images/storyBed/cover.png";
import page1 from "../../assets/images/storyBed/1.png";
import page2 from "../../assets/images/storyBed/2.png";
import page3 from "../../assets/images/storyBed/3.png";
import page4 from "../../assets/images/storyBed/4.png";
import page5 from "../../assets/images/storyBed/5.png";
import page6 from "../../assets/images/storyBed/6.png";
import page7 from "../../assets/images/storyBed/7.png";
import page8 from "../../assets/images/storyBed/8.png";
import page9 from "../../assets/images/storyBed/9.png";
import page10 from "../../assets/images/storyBed/10.png";

const pages = [page1, page2, page3, page4, page5, page6, page7, page8, page9, page10];

// Group pages into pairs (for layout)
const pagePairs = [];
for (let i = 0; i < pages.length; i += 2) {
  pagePairs.push(pages.slice(i, i + 2));
}

export default function GeneratedStory() {
  const pageRefs = useRef([]);
  const { addToCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  // Get book and personalization from location.state
  const book = location.state?.book;
  const personalization = location.state?.personalization;

  // -------------------------
  // Redirect if accessed directly
  // -------------------------
  useEffect(() => {
    if (!book || !personalization) {
      navigate("/books"); // or another safe page
    }
  }, [book, personalization, navigate]);

  const scrollToPage = (index) => {
    pageRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleAddToCart = () => {
    if (!book || !personalization) return;

    addToCart({
      id: book.id,
      title: book.title,
      price: book.price,
      quantity: 1,
      cover: cover,
      customization: personalization,
    });

    navigate("/cart");
  };

  // -------------------------
  // Show nothing if redirected
  // -------------------------
  if (!book || !personalization) return null;

  return (
    <main className="story-wrapper">
      <section className="book-layout">
        {/* LEFT INDEX */}
        <aside className="page-index">
          <div className="index-item" onClick={() => scrollToPage(0)}>
            <span className="index-number">Cover</span>
            <img src={cover} alt="Cover thumbnail" />
          </div>
          {pages.map((img, i) => (
            <div key={i} className="index-item" onClick={() => scrollToPage(i + 1)}>
              <span className="index-number">Page {i + 1}</span>
              <img src={img} alt={`Page ${i + 1}`} />
            </div>
          ))}
        </aside>

        {/* STORY PAGES */}
        <div className="story-pages">
          <div className="cover" ref={(el) => (pageRefs.current[0] = el)}>
            <img src={cover} alt="Story cover" />
          </div>
          {pagePairs.map((pair, i) => (
            <div className="page-pair" key={i} ref={(el) => (pageRefs.current[i * 2 + 1] = el)}>
              {pair.map((img, j) => (
                <img key={j} src={img} alt={`Page ${i * 2 + j + 1}`} />
              ))}
            </div>
          ))}
        </div>
      </section>

      <button className="cart-btn" onClick={handleAddToCart}>
        Add to Cart
      </button>
    </main>
  );
}
