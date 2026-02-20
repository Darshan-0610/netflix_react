// src/components/FeaturesSection.jsx

const features = [
    {
        id: 1,
        icon: <path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z" />,
        title: "Enjoy on your TV",
        description: "Watch on Smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.",
    },
    {
        id: 2,
        icon: <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" />,
        title: "Download your shows",
        description: "Save your favorites easily and always have something to watch.",
    },
    {
        id: 3,
        icon: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />,
        title: "Watch everywhere",
        description: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
    },
    {
        id: 4,
        icon: <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />,
        title: "Create profiles for kids",
        description: "Send kids on adventures with their favorite characters in a space made just for them—free with your membership.",
    },
];

// No props — self-contained static section
export default function FeaturesSection() {
    return (
        <section className="features-section" id="features">
            <h2 className="section-title">More Reasons to Join</h2>
            <div className="features-grid">
                {features.map((f) => (
                    <div key={f.id} className="feature-card">
                        <svg className="feature-icon" width="48" height="48" viewBox="0 0 24 24" fill="#E50914">
                            {f.icon}
                        </svg>
                        <h3 className="feature-title">{f.title}</h3>
                        <p className="feature-description">{f.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}