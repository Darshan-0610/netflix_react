// src/components/MyList.jsx
import PropTypes from "prop-types";
import MovieCard from "./MovieCard";

// ── MyList ────────────────────────────────────────────────────
// Props:
//   items       – array of saved movie objects
//   onCardClick – opens modal
//   onAddToList – toggles item in list (removes when already in list)

MyList.propTypes = {
    items: PropTypes.array.isRequired,
    onCardClick: PropTypes.func.isRequired,
    onAddToList: PropTypes.func.isRequired,
};

export default function MyList({ items, onCardClick, onAddToList }) {
    // Don't render the section at all when empty
    if (items.length === 0) return null;

    return (
        <section className="content-section my-list-section">
            <h2 className="section-title">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#E50914" style={{ marginRight: "10px", verticalAlign: "middle" }}>
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
                My List
                <span className="my-list-count">{items.length}</span>
            </h2>
            <div className="carousel-container">
                <div className="carousel" style={{ paddingLeft: "0" }}>
                    {items.map((item) => (
                        <MovieCard
                            key={item.id}
                            item={item}
                            onCardClick={onCardClick}
                            onAddToList={onAddToList}
                            isInList={true}          // always true — all items here are in the list
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}