import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Map gemstone names to their local image paths
const IMAGE_MAP = {
  Ruby: "/gemstones/ruby.png",
  Pearl: "/gemstones/pearl.png",
  "Red Coral": "/gemstones/red_coral.png",
  Emerald: "/gemstones/emerald.png",
  "Yellow Sapphire": "/gemstones/yellow_sapphire.png",
  Diamond: "/gemstones/diamond.png",
  "Blue Sapphire": null,
  Hessonite: null,
  "Cat's Eye": null,
};

// Emoji map for gemstones without images
const EMOJI_MAP = {
  "Blue Sapphire": "💙",
  Hessonite: "🟠",
  "Cat's Eye": "🐱",
};

function Gallery() {
  const [gemstones, setGemstones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchGemstones();
  }, []);

  const fetchGemstones = async () => {
    try {
      const res = await axios.get(`${API_URL}/gemstones`);
      if (res.data.success) {
        setGemstones(res.data.data);
      }
    } catch (err) {
      setError("Failed to load gemstones. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (val) => {
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    return `₹${val.toLocaleString("en-IN")}`;
  };

  const handleClose = () => setSelected(null);

  if (loading) {
    return (
      <div className="gallery-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p className="loading-text">Loading gemstones...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery-page">
      {/* Gallery Header */}
      <div className="gallery-header">
        <div>
          <h1 className="gallery-title">
            🖼️ Gemstone <span className="highlight">Gallery</span>
          </h1>
          <p className="gallery-subtitle">
            Explore all 9 sacred Navaratna gemstones — click any stone to learn
            more
          </p>
        </div>
        <Link to="/" className="btn-nav" id="gallery-back-btn">
          ← Back to Home
        </Link>
      </div>

      {error && <div className="auth-error">{error}</div>}

      {/* Gemstone Grid */}
      <div className="gallery-grid">
        {gemstones.map((gem) => {
          const imageUrl = IMAGE_MAP[gem.name];
          return (
            <div
              key={gem._id}
              className="gallery-item"
              onClick={() => setSelected(gem)}
              id={`gallery-item-${gem.name.replace(/\s+/g, "-").toLowerCase()}`}
            >
              {/* Image */}
              <div
                className="gallery-item-image"
                style={{
                  "--gem-color": gem.color,
                }}
              >
                {imageUrl ? (
                  <img src={imageUrl} alt={gem.name} loading="lazy" />
                ) : (
                  <div className="gallery-item-fallback">
                    <span>{EMOJI_MAP[gem.name] || "💎"}</span>
                  </div>
                )}
                <div className="gallery-item-glow"></div>
              </div>

              {/* Info */}
              <div className="gallery-item-info">
                <h3 className="gallery-item-name">{gem.name}</h3>
                <p className="gallery-item-hindi">{gem.hindiName}</p>
                <div className="gallery-item-tags">
                  <span
                    className="gallery-tag"
                    style={{
                      background: `${gem.color}18`,
                      color: gem.color,
                      borderColor: `${gem.color}40`,
                    }}
                  >
                    ● {gem.planet}
                  </span>
                </div>
                <div className="gallery-item-price">
                  <span>
                    {formatPrice(gem.priceRange.min)} –{" "}
                    {formatPrice(gem.priceRange.max)}
                  </span>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="gallery-item-overlay">
                <span>View Details →</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="gallery-modal-backdrop" onClick={handleClose}>
          <div
            className="gallery-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="gallery-modal-close"
              onClick={handleClose}
              id="modal-close-btn"
            >
              ✕
            </button>

            <div className="gallery-modal-content">
              {/* Left — Image */}
              <div
                className="gallery-modal-image"
                style={{ "--gem-color": selected.color }}
              >
                {IMAGE_MAP[selected.name] ? (
                  <img
                    src={IMAGE_MAP[selected.name]}
                    alt={selected.name}
                  />
                ) : (
                  <div className="gallery-modal-fallback">
                    <span>{EMOJI_MAP[selected.name] || "💎"}</span>
                  </div>
                )}
              </div>

              {/* Right — Details */}
              <div className="gallery-modal-details">
                <div className="gallery-modal-header">
                  <h2 className="gallery-modal-name">{selected.name}</h2>
                  <p className="gallery-modal-hindi">
                    {selected.hindiName} • {selected.planet}
                  </p>
                </div>

                {/* Zodiac Tags */}
                <div className="gallery-modal-section">
                  <h4 className="gallery-modal-label">Associated Zodiacs</h4>
                  <div className="gallery-modal-tags">
                    {selected.zodiacs.map((z) => (
                      <span key={z} className="gallery-modal-tag">
                        ♈ {z}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Goals */}
                <div className="gallery-modal-section">
                  <h4 className="gallery-modal-label">Life Goals</h4>
                  <div className="gallery-modal-tags">
                    {selected.goals.map((g) => (
                      <span
                        key={g}
                        className="gallery-modal-tag gallery-modal-tag--goal"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="gallery-modal-section">
                  <h4 className="gallery-modal-label">Description</h4>
                  <p className="gallery-modal-text">{selected.description}</p>
                </div>

                {/* Benefits */}
                <div className="gallery-modal-section">
                  <h4 className="gallery-modal-label gallery-modal-label--gold">
                    ✨ Key Benefits
                  </h4>
                  <p className="gallery-modal-text">{selected.benefits}</p>
                </div>

                {/* Price */}
                <div className="gallery-modal-price">
                  <span className="gallery-modal-price-label">
                    Price Range
                  </span>
                  <span className="gallery-modal-price-value">
                    {formatPrice(selected.priceRange.min)} –{" "}
                    {formatPrice(selected.priceRange.max)}
                  </span>
                </div>

                {/* Color indicator */}
                <div className="gallery-modal-color">
                  <span
                    className="gallery-modal-color-dot"
                    style={{ background: selected.color }}
                  ></span>
                  <span>Color: {selected.color}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
