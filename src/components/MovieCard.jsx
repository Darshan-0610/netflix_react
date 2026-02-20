// src/components/MovieCard.jsx
import { useState } from "react";
import PropTypes from "prop-types";

// ── MovieCard ─────────────────────────────────────────────────
// Props:
//   item       – movie/show data object
//   onCardClick – opens the full modal
//   rank       – optional rank number overlay (1, 2, 3 …)
//   onAddToList – adds item to My List in App state
//   isInList   – whether item is already in My List (bool)

MovieCard.propTypes = {
    item: PropTypes.shape({
        id: PropTypes.number.isRequired,
        title: PropTypes.string.isRequired,
        image: PropTypes.string.isRequired,
        year: PropTypes.number,
        rating: PropTypes.string,
        duration: PropTypes.string,
        genres: PropTypes.arrayOf(PropTypes.string),
        description: PropTypes.string,
    }).isRequired,
    onCardClick: PropTypes.func.isRequired,
    rank: PropTypes.number,
    onAddToList: PropTypes.func,
    isInList: PropTypes.bool,
};

export default function MovieCard({ item, onCardClick, rank, onAddToList, isInList = false }) {
    const [hovered, setHovered] = useState(false);

    // Portrait thumbnail
    const thumbnailImage = item.image.replace("w=800&h=450", "w=300&h=450");

    const handleAddToList = (e) => {
        e.stopPropagation(); // prevent card click (modal) from firing
        if (onAddToList) onAddToList(item);
    };

    return (
        <div
            className={`content-card ${hovered ? "card-hovered" : ""}`}
            onClick={() => onCardClick(item)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && onCardClick(item)}
            aria-label={`Open ${item.title}`}
        >
            {/* Rank number */}
            {rank !== undefined && <div className="card-rank">{rank}</div>}

            <img src={thumbnailImage} alt={item.title} loading="lazy" />

            {/* Always-visible title bar */}
            <div className="content-card-title">{item.title}</div>

            {/* Hover preview overlay — shown via state-driven class */}
            <div className={`card-preview ${hovered ? "card-preview-visible" : ""}`}>
                <div className="card-preview-info">
                    <div className="card-preview-meta">
                        <span className="preview-year">{item.year}</span>
                        <span className="preview-rating">{item.rating}</span>
                        <span className="preview-duration">{item.duration}</span>
                    </div>
                    <div className="card-preview-genres">
                        {item.genres?.slice(0, 2).map((g) => (
                            <span key={g} className="preview-genre-tag">{g}</span>
                        ))}
                    </div>
                    <p className="card-preview-desc">
                        {item.description?.slice(0, 80)}…
                    </p>
                    <div className="card-preview-actions">
                        <button
                            className="preview-play-btn"
                            onClick={(e) => { e.stopPropagation(); onCardClick(item); }}
                            aria-label={`Play ${item.title}`}
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                            Play
                        </button>
                        <button
                            className={`preview-list-btn ${isInList ? "in-list" : ""}`}
                            onClick={handleAddToList}
                            aria-label={isInList ? "Remove from My List" : "Add to My List"}
                            title={isInList ? "Remove from My List" : "Add to My List"}
                        >
                            {isInList ? (
                                // Checkmark when already in list
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                                </svg>
                            ) : (
                                // Plus icon
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}