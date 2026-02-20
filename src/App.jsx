// src/App.jsx
// ── Main App ──────────────────────────────────────────────────
// Global state managed here:
//   isDark        – dark/light theme (persisted to localStorage)
//   visitCount    – how many times user has visited (localStorage)
//   selectedMovie – which movie modal is open (null = closed)
//   myList        – user's saved My List (in-memory, session state)
//   activeSection – which section is currently visible (IntersectionObserver)

import { useState, useEffect, useRef } from "react";
import "./style.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Carousel from "./components/Carousel";
import FeaturesSection from "./components/FeaturesSection";
import FAQ from "./components/FAQ";
import MovieModal from "./components/MovieModal";
import MyList from "./components/MyList";
import Footer from "./components/Footer";
import SignIn from "./components/SignIn";
import { contentData } from "./data/contentData";

export default function App() {
  // ── Theme (localStorage persisted) ───────────────────────
  const [isDark, setIsDark] = useState(() => {
    // Read saved theme on first render — no flash of wrong theme
    return localStorage.getItem("netflix-theme") !== "light";
  });

  useEffect(() => {
    localStorage.setItem("netflix-theme", isDark ? "dark" : "light");
    if (isDark) {
      document.body.classList.remove("light-theme");
    } else {
      document.body.classList.add("light-theme");
    }
  }, [isDark]);

  // ── Visit Counter (localStorage) ─────────────────────────
  const [visitCount, setVisitCount] = useState(0);
  const visitCounted = useRef(false); // guard against StrictMode double-run

  useEffect(() => {
    if (visitCounted.current) return; // already ran, skip second call
    visitCounted.current = true;
    const count = parseInt(localStorage.getItem("netflix-visits") || "0", 10) + 1;
    localStorage.setItem("netflix-visits", count);
    setVisitCount(count);
  }, []);

  // ── Movie Modal ───────────────────────────────────────────
  const [selectedMovie, setSelectedMovie] = useState(null);
  const handleCardClick = (movie) => setSelectedMovie(movie);
  const handleCloseModal = () => setSelectedMovie(null);

  // ── My List (in-memory session state) ────────────────────
  const [myList, setMyList] = useState([]);

  const handleAddToList = (movie) => {
    setMyList((prev) =>
      prev.some((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id) // remove if already in list
        : [...prev, movie]                       // add if not in list
    );
  };

  // ── Active Section (IntersectionObserver) ────────────────
  // Tracks which section the user is scrolled into for nav highlight
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sectionIds = ["hero", "trending", "features", "faq"];
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3 } // section must be 30% visible to be "active"
      );
      observer.observe(el);
      observers.push(observer);
    });

    // Cleanup on unmount
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // ── User Authentication ──────────────────────────────────
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState("home"); // "home" | "signin"

  const handleSignIn = (email) => {
    // extract username from email (e.g. john@example.com -> john)
    const name = email.split("@")[0];
    setUser({ name });
    setCurrentView("home");
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView("home");
  };

  return (
    <div className="app">
      <Navbar
        isDark={isDark}
        onThemeToggle={() => setIsDark((d) => !d)}
        activeSection={activeSection}
        visitCount={visitCount}
        user={user}
        onSignInClick={() => setCurrentView("signin")}
        onLogoutClick={handleLogout}
      />

      {currentView === "signin" ? (
        <div style={{ marginTop: "80px" }}> {/* spacing for fixed navbar */}
          <SignIn onSignIn={handleSignIn} onBack={() => setCurrentView("home")} />
        </div>
      ) : (
        <>
          <Hero />

          {/* My List — appears just below hero when non-empty */}
          <MyList
            items={myList}
            onCardClick={handleCardClick}
            onAddToList={handleAddToList}
          />

          {/* Trending carousel with rank numbers, search bar, swipe support */}
          <Carousel
            title="Trending Now"
            items={contentData.trending}
            onCardClick={handleCardClick}
            showRanks={true}
            searchable={true}
            myList={myList}
            onAddToList={handleAddToList}
          />

          <FeaturesSection />
          <FAQ />
          <Footer />

          {/* Modal — conditional rendering, shown only when selectedMovie !== null */}
          {selectedMovie && (
            <MovieModal
              movie={selectedMovie}
              onClose={handleCloseModal}
              onAddToList={handleAddToList}
              isInList={myList.some((m) => m.id === selectedMovie.id)}
            />
          )}
        </>
      )}
    </div>
  );
}