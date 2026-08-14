import { useState, useEffect, useRef } from "react";
import "./Skills.css";

import notebook from "/notebook.png";
import laptop from "/laptop.png";
import server from "/server.png";
import database from "/database.png";
import tools from "/tools.png";
import ml from "/ml.png";

function Skills() {
    const [activeSkill, setActiveSkill] = useState(null);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect(); // Stop observing once visible
                }
            },
            {
                threshold: 0.1, // Trigger when 10% of the section is visible
                rootMargin: '0px 0px -50px 0px' // Slight offset for better timing
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.disconnect();
            }
        };
    }, []);

    const skillGroups = [
        {
            id: "languages",
            label: "Languages",
            image: notebook,
            accent: "gold",
            icon: "⌘",
            skills: ["Java", "Python", "C / C++", "JavaScript"],
        },
        {
            id: "frontend",
            label: "Frontend",
            image: laptop,
            accent: "blue",
            icon: "◈",
            skills: ["HTML", "CSS", "Tailwind CSS", "React.js", "Angular"],
        },
        {
            id: "backend",
            label: "Backend",
            image: server,
            accent: "purple",
            icon: "⚙",
            skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
        },
        {
            id: "database",
            label: "Database",
            image: database,
            accent: "green",
            icon: "◉",
            skills: ["MongoDB", "Mongoose", "MySQL", "Firebase"],
        },
        {
            id: "tools",
            label: "Developer Tools",
            image: tools,
            accent: "orange",
            icon: "✦",
            skills: ["Git", "GitHub", "Postman", "VS Code"],
        },
        {
            id: "learning",
            label: "Currently Learning",
            image: ml,
            accent: "pink",
            icon: "✎",
            skills: ["AI / ML", "NumPy & Pandas", "scikit-learn", "System Design"],
        },
    ];

    return (
        <section 
            className={`skills-section ${isVisible ? 'is-visible' : ''}`} 
            id="skills"
            ref={sectionRef}
        >
            <div className="skills-heading">
                <p>MY TOOLKIT</p>
                <h2>Tools I use to build ideas.</h2>
                <span>
                    Hover over an object on my desk to see the technologies behind it.
                </span>
            </div>

            <div className="skills-desk">
                <div className="desk-grid" />

                <div className="desk-corner-card desk-corner-card-left">
                    <span>01</span>
                    <strong>debug mode</strong>
                    <small>// keep learning</small>
                </div>

                <div className="desk-corner-card desk-corner-card-right">
                    <span>02</span>
                    <strong>ship ideas</strong>
                    <small>// build with purpose</small>
                </div>
               
                <div className="desk-label desk-label-top">✎ Built through projects & internships</div>
                <div className="desk-label desk-label-bottom">✦ Always learning, always building</div>
                
                {skillGroups.map((group, index) => {
                    const isActive = activeSkill === group.id;

                    return (
                        <button
                            type="button"
                            className={`desk-item desk-item-${group.id} ${isActive ? "is-active" : ""}`}
                            key={group.id}
                            style={{ '--delay': `${index * 0.15}s` }}
                            onMouseEnter={() => setActiveSkill(group.id)}
                            onMouseLeave={() => setActiveSkill(null)}
                            onFocus={() => setActiveSkill(group.id)}
                            onBlur={() => setActiveSkill(null)}
                            onClick={() =>
                                setActiveSkill((current) =>
                                    current === group.id ? null : group.id
                                )
                            }
                            aria-expanded={isActive}
                        >
                            <img src={group.image} alt={`${group.label} illustration`} />

                            <div className={`skill-popup popup-${group.accent}`}>
                                <div className="skill-popup-title">
                                    <span>{group.icon}</span>
                                    {group.label}
                                </div>

                                <div className="skill-popup-line" />

                                <ul>
                                    {group.skills.map((skill) => (
                                        <li key={skill}>{skill}</li>
                                    ))}
                                </ul>
                            </div>
                        </button>
                    );
                })}
            </div>
        </section>
    );
}

export default Skills;