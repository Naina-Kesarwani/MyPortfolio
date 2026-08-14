import "./RoadTripWidget.css";

const journeyCards = [
    {
        title: "🚀 Full-Stack Explorer",
        text: "From databases to polished interfaces, I build complete digital experiences.",
    },
    {
        title: "⚡ Performance Driven",
        text: "Every millisecond matters — I build for speed, accessibility, and smooth interactions.",
    },
    {
        title: "🎨 Design & Code",
        text: "I turn thoughtful designs into clean, responsive, maintainable code.",
    },
    {
        title: "💬 Let's Build",
        text: "Have an idea in mind? Let’s create something meaningful together.",
    },
];

export default function RoadTripWidget() {
    return (
        <section className="roadtrip-widget">
            <div className="roadtrip-scene">
                <div className="roadtrip-sky">
                    <div className="roadtrip-stars" />
                   
                </div>

                <div className="roadtrip-mountains" />
                <div className="roadtrip-road" />

                <div className="roadtrip-content">
                    {journeyCards.map((card, index) => (
                        <article
                            className={`roadtrip-card roadtrip-card-${index + 1}`}
                            key={card.title}
                        >
                            <h2>{card.title}</h2>
                            <p>{card.text}</p>
                        </article>
                    ))}
                </div>
                <div className="scroll-down">
                     <h1>scroll down ↓</h1>
                </div>

            </div>
        </section>
    );
}