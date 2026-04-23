import React, { useState } from "react";
import "../styles/HomePage.css";

interface HomePageProps {
  onNavigateToFirst: () => void;
  onNavigateToThird: () => void;
}

const HomePage: React.FC<HomePageProps> = ({
  onNavigateToFirst,
  onNavigateToThird,
}) => {
  const [cartMessage, setCartMessage] = useState<string>("");

  const handleAddToCart = () => {
    setCartMessage("✅ Item added to cart!");
    setTimeout(() => setCartMessage(""), 2500);
  };

  const handleBuyNow = () => {
    setCartMessage("🛒 Redirecting to checkout...");
    setTimeout(() => setCartMessage(""), 2500);
  };

  const handleLearnMore = () => {
    setCartMessage("📖 Loading product details...");
    setTimeout(() => setCartMessage(""), 2500);
  };

  return (
    <div className="home-page-container">
      {/* Navbar */}
      <nav className="home-page-navbar">
        <div className="home-page-navbar-left">
          <button
            className="nav-button nav-button--go-to-first"
            onClick={onNavigateToFirst}
            id="btn_home_go_to_first_page"
            aria-label="Navigate to First Page"
          >
            ← Page 1
          </button>
        </div>
        <div className="home-page-navbar-center">
          <span className="home-page-brand">🛍️ ShopZone</span>
        </div>
        <div className="home-page-navbar-right">
          <button
            className="nav-button nav-button--go-to-third"
            onClick={onNavigateToThird}
            id="btn_home_go_to_third_page"
            aria-label="Navigate to Third Page"
          >
            Page 3 →
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="home-page-main">
        <div className="product-card">
          {/* Image Section with Overlay Buttons */}
          <div className="product-card__image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format"
              alt="Premium Running Shoes"
              className="product-card__image"
            />

            {/* Hover Overlay with Buttons */}
            <div className="product-card__image-overlay">
              <button
                className="overlay-button overlay-button--learn-more"
                onClick={handleLearnMore}
                id="btn_product_learn_more"
                aria-label="Learn more about this product"
              >
                🔍 Learn More
              </button>
            </div>
          </div>

          {/* Card Body */}
          <div className="product-card__body">
            <div className="product-card__badge">New Arrival</div>
            <h2 className="product-card__title">AeroStride Pro X1</h2>
            <p className="product-card__subtitle">
              Premium Running Shoes · Unisex
            </p>
            <p className="product-card__description">
              Experience next-level comfort with breathable mesh upper,
              responsive foam cushioning, and a durable rubber outsole
              built for every terrain.
            </p>

            {/* Rating */}
            <div className="product-card__rating">
              <span className="stars">★★★★☆</span>
              <span className="rating-count">(248 reviews)</span>
            </div>

            {/* Price */}
            <div className="product-card__price-section">
              <span className="product-card__price-current">$89.99</span>
              <span className="product-card__price-original">$129.99</span>
              <span className="product-card__price-discount">31% OFF</span>
            </div>

            {/* Action Buttons */}
            <div className="product-card__actions">
              <button
                className="action-button action-button--add-to-cart"
                onClick={handleAddToCart}
                id="btn_product_add_to_cart"
                aria-label="Add product to cart"
              >
                🛒 Add to Cart
              </button>
              <button
                className="action-button action-button--buy-now"
                onClick={handleBuyNow}
                id="btn_product_buy_now"
                aria-label="Buy this product now"
              >
                ⚡ Buy Now
              </button>
            </div>

            {/* Feedback Toast */}
            {cartMessage && (
              <div className="product-card__toast" role="status">
                {cartMessage}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;