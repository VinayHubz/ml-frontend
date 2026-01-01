import "../styles/About.css";

export default function About() {
  return (
    <div className="about-container">
      <h2>About</h2>
      <p>Technology stack used in this application</p>

      <div className="about-grid">
        <div className="about-card">React (Frontend)</div>
        <div className="about-card">Python (Backend)</div>
        <div className="about-card">FastAPI</div>
        <div className="about-card">UNET (ML Model)</div>
        <div className="about-card">GPS Integration</div>
        <div className="about-card">Mapping Services</div>
      </div>
    </div>
  );
}

