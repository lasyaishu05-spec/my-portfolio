import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  {
    name: "NyayBot",
    category: "Multilingual Legal Document Simplifier",
    tools: "React.js, JavaScript, AI APIs, PDF upload, OCR/text extraction",
    image: "/images/projects/nyaybot.png",
    link: "https://nyay-bot-one.vercel.app/",
  },
  {
    name: "Digital Cinema",
    category: "Premium Movie Watchlist Platform",
    tools: "React.js, JavaScript, HTML, CSS, responsive cinematic UI",
    image: "/images/projects/digital-cinema.png",
    link: "https://streambox-wzo6.onrender.com/watchlist",
  },
];

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;
  let scrollDistance: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const flexLeft = document
      .querySelector(".work-flex")!
      .getBoundingClientRect().left;
    const containerLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const finalCardCenter = flexLeft + rect.width * (box.length - 0.5);
    const viewportCenter = window.innerWidth * 0.5;
    const readableOffset = Math.max(0, containerLeft * 0.15);

    translateX = Math.max(0, finalCardCenter - viewportCenter + readableOffset);
    scrollDistance = translateX + window.innerHeight * 0.35;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${scrollDistance}`,
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.name}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
