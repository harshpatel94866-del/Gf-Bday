import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './HerPov.css';

const povLines = [
  "I know sometimes my silence was loud...",
  "Maybe you felt hurt...",
  "Maybe you felt I didn't care or take things seriously...",
  "But I need you to know..."
];

export default function HerPov() {
  const containerRef = useRef(null);
  const lineRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.timeline()
            .to(lineRefs.current, {
              opacity: 1,
              y: 0,
              duration: 1.2,
              stagger: 1.5,
              ease: "power2.out"
            });
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section her-pov-section" id="her-pov" ref={containerRef}>
      <div className="her-pov-container">
        {povLines.map((line, idx) => (
          <p 
            key={idx} 
            className="pov-line" 
            ref={el => lineRefs.current[idx] = el}
          >
            {line}
          </p>
        ))}
        <p 
          className="pov-line highlight"
          ref={el => lineRefs.current[povLines.length] = el}
        >
          I do... more than anything ❤️
        </p>
      </div>
    </section>
  );
}
