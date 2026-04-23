import React from "react";
import "../styles/ThirdPage.css";

interface ThirdPageProps {
  onNavigateToHome: () => void;
}

const ThirdPage: React.FC<ThirdPageProps> = ({ onNavigateToHome }) => {
  return (
    <div className="third-page-container">
      <nav className="third-page-navbar">
        <div className="third-page-navbar-left">
          <button
            className="nav-button nav-button--go-to-home-from-third"
            onClick={onNavigateToHome}
            id="btn_third_page_go_to_home"
            aria-label="Navigate to Home Page"
          >
            🏠 Home
          </button>
        </div>
      </nav>

      <main className="third-page-main">
        <h1 className="third-page-heading">This is the 3rd Page</h1>
      </main>
    </div>
  );
};

export default ThirdPage;