import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Scope from "./pages/Scope";
import Applications from "./pages/Applications";
import About from "./pages/About";

import "./styles/global.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  const renderPage = () => {
    switch (activeTab) {
      case "scope":
        return <Scope />;
      case "applications":
        return <Applications />;
      case "about":
        return <About />;
      default:
        return <Home />;
    }
  };

  return (
    <>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="page-container">
        {renderPage()}
      </div>
    </>
  );
}

