import { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "./context/AuthContext";
import GemstoneForm from "./components/GemstoneForm";
import ResultsSection from "./components/ResultsSection";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import History from "./pages/History";
import Gallery from "./pages/Gallery";
import "./index.css";

const API_URL = "http://localhost:5000/api";

function HomePage() {
  const [view, setView] = useState("form"); // "form" | "loading" | "results" | "auth-required"
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const { token, user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    // Block unauthenticated users from getting results
    if (!user) {
      setView("auth-required");
      return;
    }

    setView("loading");
    setError("");

    try {
      const headers = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await axios.post(`${API_URL}/recommend`, formData, {
        headers,
      });

      if (response.data.success) {
        setResults(response.data.data);
        setView("results");
      } else {
        setError("Something went wrong. Please try again.");
        setView("form");
      }
    } catch (err) {
      console.error("API Error:", err);
      setError(
        err.response?.data?.message ||
          "Could not connect to server. Make sure the backend is running."
      );
      setView("form");
    }
  };

  const handleReset = () => {
    setView("form");
    setResults(null);
    setError("");
  };

  return (
    <>
      {/* Hero */}
      {(view === "form" || view === "auth-required") && (
        <section className="hero-section">
          <h1 className="hero-title">
            Discover Your <span className="highlight">Perfect Gemstone</span>
          </h1>
          <p className="hero-subtitle">
            Based on Vedic astrology — find the gemstone that aligns with your
            zodiac, goals, and budget.
          </p>
        </section>
      )}

      {/* Error message */}
      {error && (
        <div className="auth-error" style={{ marginBottom: "20px" }}>
          {error}
        </div>
      )}

      {/* Auth Required Gate */}
      {view === "auth-required" && (
        <div className="auth-gate">
          <div className="auth-gate-card">
            <span className="auth-gate-icon">🔒</span>
            <h2 className="auth-gate-title">Sign In Required</h2>
            <p className="auth-gate-text">
              You need to sign in to get personalized gemstone recommendations.
              Create a free account to unlock your perfect gemstone match!
            </p>
            <div className="auth-gate-actions">
              <Link to="/signin" className="btn-submit auth-gate-btn" id="gate-signin-btn">
                🔓 Sign In
              </Link>
              <Link to="/signup" className="btn-submit auth-gate-btn auth-gate-btn--secondary" id="gate-signup-btn">
                ✨ Create Account
              </Link>
            </div>
            <button
              className="btn-back"
              onClick={() => setView("form")}
              style={{ marginTop: "16px" }}
              id="gate-back-btn"
            >
              ← Go Back
            </button>
          </div>
        </div>
      )}

      {/* Form View */}
      {view === "form" && (
        <GemstoneForm onSubmit={handleSubmit} isLoading={false} />
      )}

      {/* Loading View */}
      {view === "loading" && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p className="loading-text">
            Consulting the stars for your perfect gemstone...
          </p>
        </div>
      )}

      {/* Results View */}
      {view === "results" && results && (
        <ResultsSection data={results} onReset={handleReset} />
      )}
    </>
  );
}

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="header">
      <Link to="/" className="logo" id="logo-link">
        <span className="logo-icon">💎</span>
        GemStone Guide
      </Link>

      <nav className="nav-links">
        <Link to="/" className="btn-nav" id="nav-home">
          🏠 Home
        </Link>
        <Link to="/gallery" className="btn-nav" id="nav-gallery">
          🖼️ Gallery
        </Link>
        {user ? (
          <>
            <Link to="/history" className="btn-nav" id="nav-history">
              📜 History
            </Link>
            <div className="nav-user-info">
              <span className="nav-user-name">Hi, {user.name}</span>
              <button
                className="btn-nav btn-nav--logout"
                onClick={handleLogout}
                id="nav-logout"
              >
                🚪 Logout
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/signin" className="btn-nav" id="nav-signin">
              🔓 Sign In
            </Link>
            <Link to="/signup" className="btn-nav btn-nav--accent" id="nav-signup">
              ✨ Sign Up
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}

function App() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="app-container">
        <div className="loading-container" style={{ minHeight: "100vh" }}>
          <div className="spinner"></div>
          <p className="loading-text">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Animated background orbs */}
      <div className="bg-orb bg-orb--purple"></div>
      <div className="bg-orb bg-orb--gold"></div>
      <div className="bg-orb bg-orb--emerald"></div>

      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/history" element={<History />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
