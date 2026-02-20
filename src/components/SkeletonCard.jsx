// src/components/SkeletonCard.jsx
// Animated grey placeholder shown while carousel content is loading

export default function SkeletonCard() {
    return (
        <div className="skeleton-card" aria-hidden="true">
            <div className="skeleton-img skeleton-shimmer" />
            <div className="skeleton-title skeleton-shimmer" />
        </div>
    );
}