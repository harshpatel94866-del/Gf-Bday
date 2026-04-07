import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './BeforeAfter.css';

export default function BeforeAfter() {
  const containerRef = useRef(null);
  const beforeRef = useRef(null);
  const afterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const tl = gsap.timeline();
          
          tl.fromTo(beforeRef.current, 
            { opacity: 0, x: -50 }, 
            { opacity: 1, x: 0, duration: 1, ease: "power2.out" }
          )
          .fromTo(afterRef.current,
            { opacity: 0, x: 50 },
            { opacity: 1, x: 0, duration: 1, ease: "power2.out" },
            "-=0.5" // overlap animation slightly
          );

          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section before-after-section" id="before-after" ref={containerRef}>
      <div className="ba-container">
        
        {/* Left: Before */}
        <div className="ba-panel panel-before" ref={beforeRef}>
          <div className="ba-icon">☁️</div>
          <h3 className="ba-title">Before You...</h3>
          <p className="ba-desc">
            Normal days... <br/>
            Nothing really felt special. <br/>
            Just existing and waiting for something to happen.
          </p>
        </div>

        {/* Right: After */}
        <div className="ba-panel panel-after" ref={afterRef}>
          <div className="ba-icon">🌈</div>
          <h3 className="ba-title">After You...</h3>
          <p className="ba-desc">
            Every moment feels alive. <br/>
            You brought color, warmth, and a reason to smile. <br/>
            My world completely changed because of you ❤️
          </p>
        </div>

      </div>
    </section>
  );
}
