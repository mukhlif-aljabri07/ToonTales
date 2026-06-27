import React, { useRef, useState } from "react";
import "./DrawYourStory.css";

export default function DrawYourStory() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [result, setResult] = useState(null);

  const startDrawing = (e) => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.strokeStyle = "#222";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.stroke();
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    setResult(null);
  };

  const createStory = () => {
    // FAKE AI RESULT (frontend only)
    setResult({
      description: "I see a happy dragon flying over a castle.",
      story:
        "Once upon a time, a friendly dragon named Spark flew over a magical castle. He loved helping children and making them smile.",
    });
  };

  return (
    <main className="draw-page">
      <div className="draw-container">

        {/* LEFT — DRAW */}
        <section className="draw-area">
          <h2>Draw Anything!</h2>

          <canvas
            ref={canvasRef}
            width={450}
            height={350}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
          />

          <div className="draw-buttons">
            <button className="secondary" onClick={clearCanvas}>
              Clear
            </button>
            <button className="primary" onClick={createStory}>
              Create Story
            </button>
          </div>
        </section>

        {/* RIGHT — RESULT */}
        <section className="story-area">
          {!result ? (
            <p className="placeholder">
              Draw something and click <strong>Create Story</strong> to see the magic!
            </p>
          ) : (
            <>
              <h3>AI Thinks You Drew:</h3>
              <p className="ai-description">{result.description}</p>

              <h3>Your Story:</h3>
              <p className="ai-story">{result.story}</p>
            </>
          )}
        </section>

      </div>
    </main>
  );
}
