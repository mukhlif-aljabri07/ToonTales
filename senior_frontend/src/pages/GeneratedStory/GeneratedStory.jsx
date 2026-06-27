import React, { useRef, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./GeneratedStory.css";
import { useCart } from "../../context/CartContext";

export default function GeneratedStory() {
  const pageRefs = useRef([]);
  const { addToCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const [pages, setPages] = useState([]);

  // Get book and personalization from location.state
  const book = location.state?.book;
  const personalization = location.state?.personalization;

  // -------------------------
  // Redirect if accessed directly
  // -------------------------
  useEffect(() => {
    if (!book || !personalization) {
      navigate("/books"); // fallback
    }
  }, [book, personalization, navigate]);

  // -------------------------
  // Fetch face-swapped pages from backend
  // -------------------------
  useEffect(() => {
    if (!book) return;

    const fetchStory = async () => {
      try {
        const res = await fetch(`/api/stories/${book.story_id}`);
        const data = await res.json();

        // Map scenes to their face-swapped images
        const swappedPages = data.scenes
          .map((scene) => {
            const swapped = scene.images.find(img => img.style === "face_swapped");
            return swapped ? `/storage/${swapped.image_url}` : null;
          })
          .filter(Boolean); // remove nulls if any

        setPages(swappedPages);
      } catch (err) {
        console.error("Error fetching story pages:", err);
      }
    };

    fetchStory();
  }, [book]);

  // -------------------------
  // Scroll to page
  // -------------------------
  const scrollToPage = (index) => {
    pageRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // -------------------------
  // Add to cart
  // -------------------------
  const handleAddToCart = () => {
    if (!book || !personalization) return;

    addToCart({
      id: book.id,
      title: book.title,
      price: book.price,
      quantity: 1,
      cover: `/storage/${book.cover_image}`,
      customization: personalization,
    });

    navigate("/cart");
  };

  // -------------------------
  // Group pages into pairs for layout
  // -------------------------
  const pagePairs = [];
  for (let i = 0; i < pages.length; i += 2) {
    pagePairs.push(pages.slice(i, i + 2));
  }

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
            <img src={`/storage/${book.cover_image}`} alt="Cover thumbnail" />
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
            <img src={`/storage/${book.cover_image}`} alt="Story cover" />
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
