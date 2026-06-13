import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000/api";

const GOAL_LABELS = {
  wealth: "💰 Wealth & Prosperity",
  health: "🏥 Health & Vitality",
  love: "❤️ Love & Relationships",
  career: "🚀 Career & Success",
  protection: "🛡️ Protection & Safety",
  wisdom: "📚 Wisdom & Knowledge",
};

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_URL}/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setHistory(res.data.data);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load history"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/history/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHistory((prev) => prev.filter((h) => h._id !== id));
    } catch (err) {
      setError("Failed to delete entry");
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm("Are you sure you want to clear all history?")) return;
    try {
      await axios.delete(`${API_URL}/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHistory([]);
    } catch (err) {
      setError("Failed to clear history");
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatBudget = (val) => {
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)} Lakh`;
    return `₹${val.toLocaleString("en-IN")}`;
  };

  if (loading) {
    return (
      <div className="history-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p className="loading-text">Loading your history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-page">
      <div className="history-header">
        <div>
          <h1 className="history-title">
            📜 Search <span className="highlight">History</span>
          </h1>
          <p className="history-subtitle">
            Your past gemstone recommendations
          </p>
        </div>
        <div className="history-actions">
          <Link to="/" className="btn-nav" id="back-home-btn">
            ← Back to Home
          </Link>
          {history.length > 0 && (
            <button
              className="btn-clear"
              onClick={handleClearAll}
              id="clear-history-btn"
            >
              🗑️ Clear All
            </button>
          )}
        </div>
      </div>

      {error && <div className="auth-error">{error}</div>}

      {history.length === 0 ? (
        <div className="history-empty">
          <span className="history-empty-icon">🔍</span>
          <h3>No searches yet</h3>
          <p>
            Your gemstone recommendations will appear here after you search.
          </p>
          <Link to="/" className="btn-submit" style={{ maxWidth: "280px", display: "inline-block", textAlign: "center", textDecoration: "none" }}>
            ✨ Find My Gemstone
          </Link>
        </div>
      ) : (
        <div className="history-list">
          {history.map((entry) => (
            <div
              key={entry._id}
              className={`history-card ${expandedId === entry._id ? "history-card--expanded" : ""}`}
            >
              <div
                className="history-card-header"
                onClick={() =>
                  setExpandedId(expandedId === entry._id ? null : entry._id)
                }
              >
                <div className="history-card-summary">
                  <div className="history-card-top">
                    <span className="history-zodiac-badge">
                      ♈ {entry.searchInput.zodiac}
                    </span>
                    <span className="history-goal-badge">
                      {GOAL_LABELS[entry.searchInput.goal] || entry.searchInput.goal}
                    </span>
                    <span className="history-budget-badge">
                      {formatBudget(entry.searchInput.budget)}
                    </span>
                  </div>
                  <div className="history-card-bottom">
                    <span className="history-date">
                      {formatDate(entry.createdAt)}
                    </span>
                    {entry.results?.primaryMatch && (
                      <span className="history-result-preview">
                        → {entry.results.primaryMatch.name}
                        {entry.results.premiumPick
                          ? ` & ${entry.results.premiumPick.name}`
                          : ""}
                      </span>
                    )}
                  </div>
                </div>
                <div className="history-card-actions">
                  <button
                    className="btn-icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(entry._id);
                    }}
                    title="Delete"
                    id={`delete-history-${entry._id}`}
                  >
                    ✕
                  </button>
                  <span className="history-expand-icon">
                    {expandedId === entry._id ? "▲" : "▼"}
                  </span>
                </div>
              </div>

              {expandedId === entry._id && (
                <div className="history-card-details">
                  <div className="history-results-grid">
                    {entry.results?.primaryMatch && (
                      <div className="history-result-card history-result-card--primary">
                        <span className="history-result-badge history-result-badge--primary">
                          ✨ Best Match
                        </span>
                        <h4>{entry.results.primaryMatch.name}</h4>
                        <p className="history-result-hindi">
                          {entry.results.primaryMatch.hindiName} •{" "}
                          {entry.results.primaryMatch.planet}
                        </p>
                        <p className="history-result-desc">
                          {entry.results.primaryMatch.description}
                        </p>
                        {entry.results.primaryMatch.priceRange && (
                          <p className="history-result-price">
                            {formatBudget(entry.results.primaryMatch.priceRange.min)} –{" "}
                            {formatBudget(entry.results.primaryMatch.priceRange.max)}
                          </p>
                        )}
                      </div>
                    )}
                    {entry.results?.premiumPick && (
                      <div className="history-result-card history-result-card--premium">
                        <span className="history-result-badge history-result-badge--premium">
                          💎 Premium Pick
                        </span>
                        <h4>{entry.results.premiumPick.name}</h4>
                        <p className="history-result-hindi">
                          {entry.results.premiumPick.hindiName} •{" "}
                          {entry.results.premiumPick.planet}
                        </p>
                        <p className="history-result-desc">
                          {entry.results.premiumPick.description}
                        </p>
                        {entry.results.premiumPick.priceRange && (
                          <p className="history-result-price">
                            {formatBudget(entry.results.premiumPick.priceRange.min)} –{" "}
                            {formatBudget(entry.results.premiumPick.priceRange.max)}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;
