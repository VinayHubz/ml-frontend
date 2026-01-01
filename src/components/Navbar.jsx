import "../styles/Navbar.css";

export default function Navbar({ activeTab, setActiveTab }) {
  const tabs = [
    { key: "home", label: "Home" },
    { key: "scope", label: "Scope" },
    { key: "applications", label: "Applications" },
    { key: "about", label: "About" },
  ];

  return (
    <nav className="top-nav">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          className={activeTab === tab.key ? "active" : ""}
          onClick={() => setActiveTab(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

