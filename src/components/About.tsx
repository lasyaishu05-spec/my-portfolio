import { useEffect, useRef } from "react";
import "./styles/About.css";

const About = () => {
  const visualRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    const start = performance.now();

    const onPointerMove = (event: PointerEvent) => {
      const rect = visual.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const animate = () => {
      const time = (performance.now() - start) / 1000;
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      visual.style.setProperty("--about-x", `${currentX}`);
      visual.style.setProperty("--about-y", `${currentY}`);

      if (imageRef.current) {
        imageRef.current.style.transform = `
          translate3d(${currentX * 24}px, ${
          currentY * 16 + Math.sin(time * 1.2) * 8
        }px, 0)
          rotateY(${currentX * -7}deg)
          rotateX(${currentY * 5}deg)
          scale(${1.01 + Math.sin(time * 1.4) * 0.006})
        `;
      }

      frame = requestAnimationFrame(animate);
    };

    visual.addEventListener("pointermove", onPointerMove);
    visual.addEventListener("pointerleave", onPointerLeave);
    animate();

    return () => {
      cancelAnimationFrame(frame);
      visual.removeEventListener("pointermove", onPointerMove);
      visual.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="about-section" id="about">
      <div className="about-visual" aria-hidden="true" ref={visualRef}>
        <div className="about-particles">
          <span>&lt;/&gt;</span>
          <span>AI</span>
          <span>{`{}`}</span>
          <span>SQL</span>
        </div>
        <img
          ref={imageRef}
          src="/images/about-ai-illustration.png"
          alt=""
          className="about-illustration"
        />
      </div>
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Passionate Computer Science Engineering student specializing in
          Generative AI with strong foundations in frontend development,
          AI-powered applications, and modern software engineering. I build
          intelligent web applications using React.js, JavaScript, SQL, and
          AI-driven technologies with a focus on user-centric design and
          real-world problem solving.
        </p>
      </div>
    </div>
  );
};

export default About;
