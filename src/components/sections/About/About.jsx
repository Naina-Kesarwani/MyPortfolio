import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./About.css";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const listRef = useRef(null);
  const cardRefs = useRef([]);

  const cards = [
    {
      number: "2024",
      title: "The First Line of Code",
      text: "Began my BCA–IBM journey at United University and developed a strong foundation in programming logic, problem-solving, and object-oriented concepts.",
      highlights: [
        "Learned programming fundamentals",
        "Practised logical problem-solving",
        "Explored AI and software development",
      ],
      tags: ["C", "C++", "Java", "Python"],
    },
    {
      number: "2025",
      title: "Designing & Developing",
      text: "Moved into modern web development, created responsive interfaces, and strengthened my Data Structures and Algorithms skills through consistent practice and projects.",
      highlights: [
        "Built responsive websites",
        "Created reusable React components",
        "Improved DSA and debugging skills",
      ],
      tags: ["DSA", "HTML", "CSS", "JavaScript", "React"],
    },
    {
      number: "2026",
      title: "Real-World Development",
      text: "Gained professional experience through internships, building an Angular Kanban application and a complete MERN business website, admin dashboard, and backend.",
      highlights: [
        "Completed an Infosys Angular internship",
        "Worked as a MERN Stack Developer Intern",
        "Built REST APIs and CRUD systems",
        "Deployed full-stack applications",
      ],
      tags: ["Angular", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    },
    {
      number: "PRESENT",
      title: "Turning Ideas Into Impact",
      text: "Expanding beyond the web by exploring React Native, Artificial Intelligence, and advanced full-stack development while creating practical digital products.",
      highlights: [
        "Building web and mobile applications",
        "Exploring AI and Machine Learning",
        "Improving full-stack development skills",
        "Creating polished portfolio projects",
      ],
      tags: ["MERN", "React Native", "AI/ML", "Firebase"],
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    const list = listRef.current;
    const cardElements = cardRefs.current;

    const ctx = gsap.context(() => {
      const getScrollDistance = () => {
        const extraSpaceForLastCard = 280;
        return Math.max(
          0,
          list.scrollWidth - wrapper.offsetWidth + extraSpaceForLastCard
        );
      };

      /* Main horizontal movement */
      const horizontalScroll = gsap.to(list, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      /* First card appears when the About section enters */
      gsap.fromTo(
        cardElements[0],
        {
          autoAlpha: 0,
          y: 45,
          scale: 0.96,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 45%",
            scrub: 0.5,
          },
        }
      );

      /* Cards 02, 03 and 04 appear only when they enter the screen */
      cardElements.slice(1).forEach((card) => {
        gsap.fromTo(
          card,
          {
            autoAlpha: 0,
            y: 55,
            scale: 0.96,
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalScroll,
              start: "left 92%",
              end: "left 55%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about-side-scroll" ref={sectionRef}>
      <div className="about-scroll-heading">
        <p>WHO AM I?</p>
        <h2>
          I'm Naina Kesarwani, a BCA–IBM student specializing in Artificial
          Intelligence. I build responsive web and mobile applications,
          combining clean design, full-stack development, and practical
          problem-solving.
        </h2>
      </div>

      <div className="about-scroll-wrapper" ref={wrapperRef}>
        <div className="about-scroll-list" ref={listRef}>
          {cards.map((card, index) => (
            <article
              className="about-scroll-card"
              key={card.number}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
            >
              <span className="about-card-number">{card.number}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>

              {/* Highlights List */}
              <ul className="card-highlights">
                {card.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              {/* Tags */}
              <div className="card-tags">
                {card.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <span className="about-card-arrow">↗</span>

              {/* Connector between cards */}
              {index < cards.length - 1 && (
                <svg
                  className="about-final-connector"
                  viewBox="0 0 500 390"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M 0 190 C 150 85, 330 290, 500 195" />
                </svg>
              )}

              {/* End marker after last card */}
              {index === cards.length - 1 && (
                <>
                  <svg
                    className="about-final-connector"
                    viewBox="0 0 500 390"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M 0 190 C 150 85, 330 290, 500 195" />
                  </svg>
                  <span className="about-card-end-marker">
                    <span className="about-card-end-dot" />
                  </span>
                </>
              )}
            </article>
          ))}

          {/* Makes room for the final destination marker */}
          <div className="about-route-end-space" />
        </div>
      </div>
    </section>
  );
}

export default About;