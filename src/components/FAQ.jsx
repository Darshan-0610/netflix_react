// src/components/FAQ.jsx
import { useState } from "react";

const faqData = [
    { q: "What is Netflix?", a: ["Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.", "You can watch as much as you want, whenever you want without a single commercial – all for one low monthly price. There's always something new to discover!"] },
    { q: "How much does Netflix cost?", a: ["Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans start at ₹149 a month. No extra costs, no contracts."] },
    { q: "Where can I watch?", a: ["Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web from your personal computer or on any internet-connected device that offers the Netflix app.", "You can also download your favorite shows with the iOS, Android, or Windows 10 app."] },
    { q: "How do I cancel?", a: ["Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime."] },
    { q: "What can I watch on Netflix?", a: ["Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want."] },
    { q: "Is Netflix good for kids?", a: ["The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies.", "Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch."] },
];

// Feature: FAQ accordion — activeIndex state drives show/hide
// No DOM classList manipulation — purely conditional rendering
export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggle = (i) => setActiveIndex(activeIndex === i ? null : i);

    return (
        <section className="faq-section" id="faq">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <div className="faq-container">
                {faqData.map((item, i) => {
                    const isOpen = activeIndex === i;
                    return (
                        <div key={i} className="faq-item">
                            <button
                                className="faq-question"
                                aria-expanded={isOpen}
                                onClick={() => toggle(i)}
                                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggle(i)}
                            >
                                <span>{item.q}</span>
                                <svg className="faq-icon" width="24" height="24" viewBox="0 0 24 24" fill="white">
                                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                                </svg>
                            </button>
                            <div className={`faq-answer ${isOpen ? "active" : ""}`}>
                                {item.a.map((para, j) => <p key={j}>{para}</p>)}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}