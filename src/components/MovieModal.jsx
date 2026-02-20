// src/components/MovieModal.jsx
import { useEffect } from "react";
import PropTypes from "prop-types";

// ── MovieModal ────────────────────────────────────────────────
// Props:
//   movie       – selected movie object (null = closed)
//   onClose     – closes modal in App
//   onAddToList – adds/removes from My List
//   isInList    – whether this movie is already in My List

MovieModal.propTypes = {
    movie: PropTypes.object,
    onClose: PropTypes.func.isRequired,
    onAddToList: PropTypes.func,
    isInList: PropTypes.bool,
};

export default function MovieModal({ movie, onClose, onAddToList, isInList = false }) {
    // Close on ESC key
    useEffect(() => {
        const handleKey = (e) => { if (e.key === "Escape") onClose(); };
        document.addEventListener("keydown", handleKey);
        document.body.classList.add("modal-open");
        return () => {
            document.removeEventListener("keydown", handleKey);
            document.body.classList.remove("modal-open");
        };
    }, [onClose]);

    if (!movie) return null;

    return (
        <div className="modal active" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
            <div className="modal-overlay" onClick={onClose} />
            <div className="modal-content">
                <button className="modal-close" onClick={onClose} aria-label="Close Modal">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                    </svg>
                </button>

                {/* Banner */}
                <div className="modal-banner">
                    <img src={movie.image} alt={movie.title} />
                    <div className="modal-banner-overlay" />
                    <div className="modal-banner-content">
                        <h2 className="modal-title" id="modalTitle">{movie.title}</h2>
                        <div className="modal-actions">
                            <button className="btn btn-play modal-play-btn">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                                Play
                            </button>

                            {/* My List button inside modal */}
                            <button
                                className={`btn-icon modal-list-btn ${isInList ? "in-list" : ""}`}
                                onClick={() => onAddToList && onAddToList(movie)}
                                aria-label={isInList ? "Remove from My List" : "Add to My List"}
                                title={isInList ? "Remove from My List" : "Add to My List"}
                            >
                                {isInList ? (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                                    </svg>
                                ) : (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                        <path d="M12 5v14M5 12h14" />
                                    </svg>
                                )}
                            </button>

                            <button className="btn-icon" aria-label="Like" title="Like">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Details */}
                <div className="modal-details">
                    <div className="modal-meta">
                        <span className="modal-year">{movie.year}</span>
                        <span className="modal-rating">{movie.rating}</span>
                        <span className="modal-duration">{movie.duration}</span>
                        <span className="modal-quality">HD</span>
                    </div>
                    <div className="modal-genres">
                        {movie.genres?.map((g) => <span key={g} className="genre-tag">{g}</span>)}
                    </div>
                    <p className="modal-description">{movie.description}</p>
                    <div className="modal-info-grid">
                        <div className="modal-info-item">
                            <span className="info-label">Cast:</span>
                            <span className="info-value">{movie.cast}</span>
                        </div>
                        <div className="modal-info-item">
                            <span className="info-label">Genres:</span>
                            <span className="info-value">{movie.genres?.join(", ")}</span>
                        </div>
                        <div className="modal-info-item">
                            <span className="info-label">Director:</span>
                            <span className="info-value">{movie.director}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}