import "../styles/Scope.css";

export default function Scope() {
  return (
    <div className="scope-container">
      <h2>Application Scope</h2>

      <div className="scope-grid">
        <div className="scope-card">
          <h3>GPS</h3>
          <ul>
            <li>Location-aware image processing</li>
            <li>GPS-ready backend architecture</li>
            <li>Future map overlay support</li>
          </ul>
        </div>

        <div className="scope-card">
          <h3>Future Extensions</h3>
          <ul>
            <li>Mapping integration</li>
            <li>Survey loading</li>
            <li>Construction title analysis</li>
            <li>Batch image processing</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

