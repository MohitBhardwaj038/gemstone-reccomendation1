import { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "./context/AuthContext";
import GemstoneForm from "./components/GemstoneForm";
import ResultsSection from "./components/ResultsSection";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import History from "./pages/History";
import "./index.css";

const API_URL = "http://localhost:5000/api";

function HomePage() {
  const [view, setView] = useState("form"); // "form" | "loading" | "results"
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const { token } = useAuth();

  const handleSubmit = async (formData) => {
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
      {view === "form" && (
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
        </Routes>
      </main>
    </div>
  );
}

export default App;
