// src/components/Footer.jsx

const footerLinks = [
    ["FAQ", "Investor Relations", "Privacy", "Speed Test"],
    ["Help Center", "Jobs", "Cookie Preferences", "Legal Notices"],
    ["Account", "Ways to Watch", "Corporate Information", "Only on Netflix"],
    ["Media Center", "Terms of Use", "Contact Us"],
];

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <p className="footer-contact">Questions? Call 1-844-505-2993</p>
                <div className="footer-links">
                    {footerLinks.map((col, ci) => (
                        <div key={ci} className="footer-column">
                            {col.map((link) => (
                                <a key={link} href="#" className="footer-link">{link}</a>
                            ))}
                        </div>
                    ))}
                </div>
                <select className="language-select footer-language" aria-label="Select Language">
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                </select>
                <p className="footer-copyright">Netflix Clone 2026</p>
            </div>
        </footer>
    );
}