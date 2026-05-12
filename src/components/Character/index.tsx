import { useEffect, useRef } from "react";
import { useLoading } from "../../context/LoadingProvider";
import { setAllTimeline } from "../utils/GsapScroll";

const CharacterModel = () => {
  const { setLoading } = useLoading();
  const avatarRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLImageElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLoading(100);
    setAllTimeline();

    let frame = 0;
    let start = performance.now();
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const updatePointer = (event: MouseEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const animate = () => {
      const time = (performance.now() - start) / 1000;
      const idleY = Math.sin(time * 1.2) * 9;
      const idleRotate = Math.sin(time * 0.8) * 1.4;
      const heroFade = Math.min(
        1,
        Math.max(0, window.scrollY / (window.innerHeight * 0.48))
      );
      const visible = 1 - heroFade;

      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      avatarRef.current?.style.setProperty("--avatar-x", `${currentX}`);
      avatarRef.current?.style.setProperty("--avatar-y", `${currentY}`);
      if (avatarRef.current) {
        avatarRef.current.style.opacity = `${visible}`;
        avatarRef.current.style.pointerEvents = visible > 0.05 ? "inherit" : "none";
        avatarRef.current.style.transform = `
          translateX(-50%)
          translate3d(${currentX * 28}px, ${
          currentY * 12 + idleY - heroFade * 120
        }px, 0)
          rotateY(${currentX * -11}deg)
          rotateX(${currentY * 7}deg)
          rotateZ(${idleRotate}deg)
        `;
      }

      if (portraitRef.current) {
        portraitRef.current.style.transform = `
          translate3d(${currentX * -26}px, ${currentY * -14}px, 0)
          scale(${1.02 + Math.sin(time * 1.6) * 0.012})
        `;
        portraitRef.current.style.filter = `
          drop-shadow(${currentX * -18}px ${currentY * -8}px 28px rgba(196, 129, 255, 0.38))
          drop-shadow(0 0 18px rgba(255, 141, 255, 0.16))
        `;
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `
          translate(
            calc(-50% + ${currentX * -38}px),
            calc(78% + ${currentY * -28}px)
          )
          scale(${1.52 + Math.sin(time) * 0.08})
        `;
      }

      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", updatePointer);
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", updatePointer);
    };
  }, [setLoading]);

  return (
    <div className="character-container">
      <div className="character-model character-image-model" ref={avatarRef}>
        <div className="character-rim" ref={glowRef}></div>
        <div className="hero-girl-avatar-wrap">
          <img
            ref={portraitRef}
            className="hero-girl-avatar"
            src="/images/girl-avatar-hero.png"
            alt="Akku Lasya 3D girl avatar"
          />
        </div>
        <div className="character-hover"></div>
      </div>
    </div>
  );
};

export default CharacterModel;
