import "./RightWidget.css";

const highlights = [
  "MERN projects",
  "React & Native",
  "Responsive UI",
  "Always building",
];

export default function RightWidget() {
  return (
    <section className="journey-widget">
      <div className="journey-paper">
        <div className="paper-rings" aria-hidden="true">
          {Array.from({ length: 9 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>

        <span className="journey-car" aria-hidden="true">🚗</span>
        <span className="journey-pencil" aria-hidden="true">✏️</span>

        <div className="journey-content">
          <p className="journey-kicker">my developer story</p>

          <h2>Building My Digital Journey</h2>

          <p className="journey-description">
            I turn ideas into responsive websites and thoughtful mobile
            experiences with clean code and creativity.
          </p>

          <p className="journey-description journey-description-small">
            Every project is one more step in my growth as a developer.
          </p>

          <div className="journey-bottom">
            <a href="#projects" className="journey-button">
              ✦ Explore Projects
            </a>

            <p className="journey-tip">
              <strong>Tip:</strong> Start with curiosity.
            </p>
          </div>
        </div>

        <aside className="quick-note">
          <div className="note-tape" aria-hidden="true" />

          <h3>Highlights</h3>

          <ul>
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </aside>

        <span className="journey-star" aria-hidden="true">★</span>
      </div>
    </section>
  );
}