// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import PropTypes from "prop-types";

// ── Navbar ──────────────────────────────────────────────────
// Props:
//   isDark        – current theme (bool)
//   onThemeToggle – toggles theme in App
//   activeSection – which section is visible (string) for nav highlight
//   visitCount    – number of visits from localStorage (number)
Navbar.propTypes = {
    isDark: PropTypes.bool.isRequired,
    onThemeToggle: PropTypes.func.isRequired,
    activeSection: PropTypes.string,
    visitCount: PropTypes.number,
    user: PropTypes.object,
    onSignInClick: PropTypes.func,
    onLogoutClick: PropTypes.func,
};

export default function Navbar({ isDark, onThemeToggle, activeSection, visitCount, user, onSignInClick, onLogoutClick }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);  // hamburger state
    const [showToast, setShowToast] = useState(false);   // visit toast

    // Scroll effect — state drives class, no DOM manipulation
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Show visit toast briefly on mount
    useEffect(() => {
        if (visitCount > 1) {
            setShowToast(true);
            const t = setTimeout(() => setShowToast(false), 3500);
            return () => clearTimeout(t);
        }
    }, [visitCount]);

    // Close hamburger menu on resize to desktop
    useEffect(() => {
        const handleResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    // Nav links — each has an id matching the section it scrolls to
    const navLinks = [
        { label: "Home", section: "hero" },
        { label: "Trending", section: "trending" },
        { label: "Features", section: "features" },
        { label: "FAQ", section: "faq" },
    ];

    const scrollToSection = (sectionId) => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
        setMenuOpen(false);
    };

    return (
        <>
            <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
                <div className="navbar-container">
                    {/* Logo — scrolls to top on click */}
                    <div className="navbar-left">
                        <h1 className="logo" onClick={scrollToTop} role="button" tabIndex={0}
                            onKeyDown={(e) => e.key === "Enter" && scrollToTop()}>
                            NETFLIX
                        </h1>
                    </div>

                    {/* Desktop nav links with active highlight */}
                    <div className="navbar-links desktop-only">
                        {navLinks.map(({ label, section }) => (
                            <button
                                key={section}
                                className={`nav-link ${activeSection === section ? "nav-link-active" : ""}`}
                                onClick={() => scrollToSection(section)}
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    <div className="navbar-right">
                        {/* Visit counter badge */}
                        {visitCount > 0 && (
                            <span className="visit-badge" title={`You've visited ${visitCount} times`}>
                                #{visitCount}
                            </span>
                        )}

                        {/* Theme Toggle */}
                        <button className="theme-toggle" onClick={onThemeToggle} aria-label="Toggle Theme">
                            <svg className="theme-icon sun-icon" width="20" height="20" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="5" />
                                <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                                <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                            </svg>
                            <svg className="theme-icon moon-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                            </svg>
                        </button>

                        <select className="language-select desktop-only" aria-label="Select Language">
                            <option value="en">English</option>
                            <option value="es">Español</option>
                            <option value="fr">Français</option>
                        </select>

                        {/* Sign In / User Profile */}
                        {user ? (
                            <div className="user-menu" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <span className="user-greeting">Welcome, {user.name}</span>
                                <button className="btn btn-secondary" onClick={onLogoutClick}>
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <button className="btn btn-primary" onClick={onSignInClick}>
                                Sign In
                            </button>
                        )}

                        {/* Hamburger — mobile only */}
                        <button
                            className="hamburger"
                            onClick={() => setMenuOpen((o) => !o)}
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                        >
                            <span className={`hamburger-line ${menuOpen ? "open" : ""}`} />
                            <span className={`hamburger-line ${menuOpen ? "open" : ""}`} />
                            <span className={`hamburger-line ${menuOpen ? "open" : ""}`} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile slide-in menu — conditional rendering */}
            {menuOpen && (
                <div className="mobile-menu" role="dialog" aria-label="Navigation menu">
                    <div className="mobile-menu-overlay" onClick={() => setMenuOpen(false)} />
                    <div className="mobile-menu-panel">
                        <p className="mobile-menu-logo">NETFLIX</p>
                        {navLinks.map(({ label, section }) => (
                            <button
                                key={section}
                                className={`mobile-nav-link ${activeSection === section ? "nav-link-active" : ""}`}
                                onClick={() => scrollToSection(section)}
                            >
                                {label}
                            </button>
                        ))}
                        <select className="language-select" style={{ marginTop: "20px", width: "100%" }}>
                            <option value="en">English</option>
                            <option value="es">Español</option>
                            <option value="fr">Français</option>
                        </select>
                    </div>
                </div>
            )}

            {/* Visit count toast */}
            {showToast && visitCount > 1 && (
                <div className="visit-toast">
                    👋 Welcome back! Visit #{visitCount}
                </div>
            )}
        </>
    );
}