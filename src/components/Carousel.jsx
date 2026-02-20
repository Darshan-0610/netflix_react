// src/components/Carousel.jsx
import { useState, useEffect, useRef, useCallback } from "react";
import PropTypes from "prop-types";
import MovieCard from "./MovieCard";
import SkeletonCard from "./SkeletonCard";

// ── Carousel ──────────────────────────────────────────────────
// Props:
//   title       – section heading string
//   items       – array of movie objects
//   onCardClick – opens full modal in App
//   showRanks   – shows 1 2 3 … overlay on each card
//   searchable  – shows search bar above carousel
//   myList      – current My List array (to check isInList)
//   onAddToList – passes add/remove action up to App

Carousel.propTypes = {
    title: PropTypes.string.isRequired,
    items: PropTypes.array.isRequired,
    onCardClick: PropTypes.func.isRequired,
    showRanks: PropTypes.bool,
    searchable: PropTypes.bool,
    myList: PropTypes.array,
    onAddToList: PropTypes.func,
};

export default function Carousel({
    title, items, onCardClick,
    showRanks = false, searchable = false,
    myList = [], onAddToList,
}) {
    const carouselRef = useRef(null);
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);

    const [isLoading, setIsLoading] = useState(true);  // skeleton state
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [query, setQuery] = useState("");     // search state

    // Simulate skeleton loading — hides after 1.2s
    useEffect(() => {
        const t = setTimeout(() => setIsLoading(false), 1200);
        return () => clearTimeout(t);
    }, []);

    // Filter items by search query
    const filtered = items.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
    );

    // Button visibility — driven by scroll state
    const updateButtons = useCallback(() => {
        const el = carouselRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 0);
        setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
    }, []);

    useEffect(() => {
        const el = carouselRef.current;
        if (!el) return;
        el.addEventListener("scroll", updateButtons);
        window.addEventListener("resize", updateButtons);
        updateButtons();
        return () => {
            el.removeEventListener("scroll", updateButtons);
            window.removeEventListener("resize", updateButtons);
        };
    }, [updateButtons]);

    const scrollLeft = () => {
        const el = carouselRef.current;
        if (el) el.scrollBy({ left: -(el.offsetWidth * 0.8), behavior: "smooth" });
    };
    const scrollRight = () => {
        const el = carouselRef.current;
        if (el) el.scrollBy({ left: el.offsetWidth * 0.8, behavior: "smooth" });
    };

    // Touch swipe support — swipe left/right to scroll carousel
    const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
    const handleTouchEnd = (e) => {
        touchEndX.current = e.changedTouches[0].clientX;
        const diff = touchStartX.current - touchEndX.current;
        if (Math.abs(diff) > 50) {         // min swipe distance threshold
            const el = carouselRef.current;
            if (el) el.scrollBy({ left: diff * 2, behavior: "smooth" });
        }
    };

    return (
        <section className="content-section" id={title === "Trending Now" ? "trending" : undefined}>
            <div className="carousel-header">
                <h2 className="section-title">{title}</h2>
                {/* Search bar — only shown when searchable prop is true */}
                {searchable && (
                    <div className="search-bar-wrapper">
                        <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                        </svg>
                        <input
                            type="text"
                            className="search-bar"
                            placeholder="Search titles…"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            aria-label="Search titles"
                        />
                        {query && (
                            <button className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">×</button>
                        )}
                    </div>
                )}
            </div>

            <div className="carousel-container">
                <button
                    className={`carousel-btn carousel-btn-left ${!canScrollLeft ? "hidden" : ""}`}
                    onClick={scrollLeft} aria-label="Scroll Left"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                    </svg>
                </button>

                <div
                    className="carousel"
                    ref={carouselRef}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    {/* Show skeletons while loading, then real cards */}
                    {isLoading
                        ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
                        : filtered.length > 0
                            ? filtered.map((item, index) => (
                                <MovieCard
                                    key={item.id}
                                    item={item}
                                    onCardClick={onCardClick}
                                    rank={showRanks ? index + 1 : undefined}
                                    onAddToList={onAddToList}
                                    isInList={myList.some((m) => m.id === item.id)}
                                />
                            ))
                            : (
                                <p className="no-results">No results for "{query}"</p>
                            )
                    }
                </div>

                <button
                    className={`carousel-btn carousel-btn-right ${!canScrollRight ? "hidden" : ""}`}
                    onClick={scrollRight} aria-label="Scroll Right"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                    </svg>
                </button>
            </div>
        </section>
    );
}