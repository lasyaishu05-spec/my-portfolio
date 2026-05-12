import { useEffect, useMemo, useRef, useState } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

const carouselImages = [
  "/images/carousel/carousel-1.jpeg",
  "/images/carousel/carousel-2.jpeg",
  "/images/carousel/carousel-3.jpeg",
  "/images/carousel/carousel-4.jpeg",
  "/images/carousel/carousel-5.jpeg",
];

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeImage, setActiveImage] = useState(2);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  const cards = useMemo(
    () =>
      carouselImages.map((image, index) => ({
        image,
        label: `0${index + 1}`,
      })),
    []
  );

  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % carouselImages.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
        <p className="what-tagline">I build. I explore. I edit.</p>
      </div>
      <div className="what-box">
        <div className="memory-carousel" aria-label="Photo carousel">
          <div className="memory-carousel-frame">
            {cards.map((card, index) => {
              const rawOffset = index - activeImage;
              const offset =
                rawOffset > cards.length / 2
                  ? rawOffset - cards.length
                  : rawOffset < -cards.length / 2
                  ? rawOffset + cards.length
                  : rawOffset;
              const absOffset = Math.abs(offset);

              return (
                <motion.figure
                  className="memory-card"
                  key={card.image}
                  onClick={() => setActiveImage(index)}
                  animate={{
                    x: `calc(-50% + ${offset * 42}%)`,
                    y: absOffset === 0 ? "-56%" : "-50%",
                    z: -absOffset * 90,
                    rotateY: offset * -18,
                    rotateZ: offset * 3,
                    scale: absOffset === 0 ? 1 : absOffset === 1 ? 0.82 : 0.68,
                    opacity: absOffset > 2 ? 0 : absOffset === 0 ? 1 : 0.72,
                    filter:
                      absOffset === 0
                        ? "brightness(1) saturate(1.05)"
                        : "brightness(0.7) saturate(0.75)",
                  }}
                  whileHover={{
                    scale: absOffset === 0 ? 1.06 : 0.9,
                    y: absOffset === 0 ? "-61%" : "-56%",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 170,
                    damping: 24,
                    mass: 0.8,
                  }}
                  style={{
                    zIndex: 10 - absOffset,
                    pointerEvents: absOffset > 2 ? "none" : "auto",
                  }}
                >
                <img
                  src={card.image}
                  alt={`Portfolio moment ${index + 1}`}
                  className="memory-carousel-img"
                />
                  <figcaption>{card.label}</figcaption>
                </motion.figure>
              );
            })}
          </div>
          <div className="memory-carousel-meta">
            <span>Moments Gallery</span>
            <div className="memory-carousel-dots">
              {cards.map((card, index) => (
                <button
                  key={card.image}
                  className={index === activeImage ? "active" : ""}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show moment ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>FRONTEND</h3>
              <h4>Web development</h4>
              <p>
                I create responsive, modern web experiences with clean
                navigation, accessible layouts, and user-focused interaction
                patterns.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">JavaScript</div>
                <div className="what-tags">React.js</div>
                <div className="what-tags">HTML</div>
                <div className="what-tags">CSS</div>
                <div className="what-tags">Responsive Web Design</div>
                <div className="what-tags">SQL</div>
                <div className="what-tags">GitHub</div>
                <div className="what-tags">VS Code</div>
                <div className="what-tags">Cursor</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>AI APPS</h3>
              <h4>Generative AI</h4>
              <p>
                I explore AI-powered products, prompt workflows, and intelligent
                agent concepts that turn complex information into useful
                software experiences.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Generative AI Concepts</div>
                <div className="what-tags">AI Agents Fundamentals</div>
                <div className="what-tags">Prompt Engineering</div>
                <div className="what-tags">AI APIs</div>
                <div className="what-tags">Canva</div>
                <div className="what-tags">CapCut</div>
                <div className="what-tags">Anti-Gravity</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
