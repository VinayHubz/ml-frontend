import "../styles/Applications.css";

export default function Applications() {
  const applications = [
    "Urban Planning",
    "Agriculture Monitoring",
    "Forest & Environmental Monitoring",
    "Water Resource Management",
    "Disaster Management",
    "Infrastructure Development",
    "Defence & Surveillance",
    "Mapping & Surveying",
    "Climate Change Analysis",
    "Real Estate & Land Valuation",
  ];

  return (
    <div className="applications-container">
      <h2>Applications</h2>

      <div className="applications-grid">
        {applications.map((app, index) => (
          <div key={index} className="application-card">
            {app}
          </div>
        ))}
      </div>
    </div>
  );
}

