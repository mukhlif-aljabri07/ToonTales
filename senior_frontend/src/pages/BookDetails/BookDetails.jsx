import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BookDetails({ book }) {
  const [childFile, setChildFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setChildFile(e.target.files[0]);
  };

  const handleFaceSwap = async () => {
    if (!childFile) return alert("Please select a photo first!");
    setLoading(true);

    try {
      // 1️⃣ Upload child photo
      const formData = new FormData();
      formData.append("child_face", childFile);

      const uploadRes = await fetch("http://localhost:8000/api/child-face", {
        method: "POST",
        body: formData,
      });
      const uploadData = await uploadRes.json();
      const childFacePath = uploadData.child_face_path;

      // 2️⃣ Call Laravel face-swap API for the selected book/story
      const swapRes = await fetch(
        `http://localhost:8000/api/stories/${book.id}/face-swap`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ child_face_path: childFacePath }),
        }
      );

      const swapData = await swapRes.json();
      if (swapRes.status !== 200) throw new Error(swapData.error || "Face swap failed");

      // 3️⃣ Navigate to GeneratedStory page
      navigate("/generated-story", {
        state: {
          book,
          personalization: { child_face_path: childFacePath },
          swapped_pages: swapData.swapped_images.map(
            (img) => `http://localhost:8000/storage/${img}`
          ),
        },
      });
    } catch (err) {
      console.error("Face swap failed:", err);
      alert("Face swap failed. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="book-details">
      <h1>{book.title}</h1>
      <img src={`http://localhost:8000/storage/${book.cover_image}`} alt="Cover" />

      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button onClick={handleFaceSwap} disabled={loading}>
        {loading ? "Processing..." : "Generate Story"}
      </button>
    </div>
  );
}
