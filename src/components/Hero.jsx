// src/components/Hero.jsx
import { useState, useEffect } from "react";

// ── Hero ─────────────────────────────────────────────────────
// Features:
//   • Email form with state-driven validation (no alert())
//   • localStorage: pre-fills saved email, saves on success
// No required props — self-contained section
export default function Hero() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // localStorage: pre-fill saved email on mount
    useEffect(() => {
        const saved = localStorage.getItem("netflix-email");
        if (saved) setEmail(saved);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!email.trim()) {
            setError("Please enter an email address.");
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError("Please enter a valid email (e.g. name@example.com).");
            return;
        }

        // Save to localStorage on success
        localStorage.setItem("netflix-email", email);
        setSuccess(`🎉 We'll send more info to ${email}`);
        setEmail("");
    };

    return (
        <section className="hero" id="hero">
            <div className="hero-overlay" />
            <div className="hero-content">
                <h1 className="hero-title">Unlimited movies,<br />shows, and more</h1>
                <p className="hero-subtitle">Starts at ₹149. Cancel at any time.</p>
                <p className="hero-text">
                    Ready to watch? Enter your email to create or restart your membership.
                </p>

                <form className="hero-email-form" onSubmit={handleSubmit} noValidate>
                    <input
                        type="email"
                        className="email-input"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(""); setSuccess(""); }}
                        aria-label="Email address"
                        style={error ? { borderColor: "#E50914", borderWidth: "2px" } : {}}
                    />
                    <button type="submit" className="btn btn-subscribe hero-cta-btn">
                        Get Started
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                        </svg>
                    </button>
                </form>

                {error && <p className="hero-form-msg hero-form-error">⚠️ {error}</p>}
                {success && <p className="hero-form-msg hero-form-success">{success}</p>}
            </div>
        </section>
    );
}