import React from "react";
import "../styles/FirstPage.css";

interface FirstPageProps {
  onNavigateToHome: () => void;
}

const FirstPage: React.FC<FirstPageProps> = ({ onNavigateToHome }) => {
  return (
    <div className="first-page-container">
      <nav className="first-page-navbar">
        <div className="first-page-navbar-right">
          <button
            className="nav-button nav-button--go-to-home-from-first"
            onClick={onNavigateToHome}
            id="btn_first_page_go_to_home"
            aria-label="Navigate to Home Page"
          >
            🏠 Home
          </button>
        </div>
      </nav>

      <main className="first-page-main">
        <h1 className="first-page-heading">This is the 1st Page</h1>
      </main>
    </div>
  );
};

export default FirstPage;