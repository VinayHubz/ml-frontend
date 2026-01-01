import { useState } from "react";
import "../styles/Home.css";

export default function Home() {
  const [outputImage, setOutputImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    // Mock backend processing (replace later with API call)
    setTimeout(() => {
      setOutputImage(
        `https://picsum.photos/900/550?cache=${Date.now()}`
      );
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="home-wrapper">
      {/* Left Card - Upload */}
      <div className="home-card">
        <label className="upload-pill-btn">
          Upload Image
          <input
            type="file"
            accept="image/png,image/jpeg"
            hidden
            onChange={handleUpload}
          />
        </label>
      </div>

      {/* Right Card - Output */}
      <div className="home-card">
        {loading && <p className="placeholder">Processing...</p>}

        {!loading && outputImage && (
          <img
            src={outputImage}
            alt="Processed Output"
            className="output-img"
          />
        )}

        {!loading && !outputImage && (
          <p className="placeholder">
            Processed output will appear here
          </p>
        )}
      </div>
    </div>
  );
}

