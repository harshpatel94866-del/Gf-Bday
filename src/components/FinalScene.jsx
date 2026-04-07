import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './FinalScene.css';

const finalLines = [
  "Nancy…",
  "No matter how many mistakes I made…",
  "No matter what happens tomorrow…",
  "I will always choose you…",
  "Again and again…",
  "In every lifetime… ❤️",
];

export default function FinalScene() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [linesVisible, setLinesVisible] = useState([]);
  const [showButton, setShowButton] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    finalLines.forEach((_, i) => {
      setTimeout(() => {
        setLinesVisible(prev => [...prev, i]);
      }, i * 1200 + 500);
    });

    setTimeout(() => {
      setShowButton(true);
    }, finalLines.length * 1200 + 1000);
  }, [visible]);

  const handleEnding = () => {
    setIsEnding(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.loop = true;
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
  };

  // Floating particles
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 10,
    duration: Math.random() * 8 + 6,
    opacity: Math.random() * 0.6 + 0.1,
  }));

  return (
    <section className="section final-section" ref={sectionRef} id="final">
      <div className="final-particles">
        {particles.map(p => (
          <span
            key={p.id}
            className="final-particle"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      <div className="final-glow-orb" />

      <audio ref={audioRef} src="/heartbeat.mp3" preload="auto" />

      <div className={`final-content ${isEnding ? 'hidden-content' : ''}`}>
        <div className="final-lines">
          {finalLines.map((line, i) => (
            <p
              key={i}
              className={`final-line ${linesVisible.includes(i) ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {line}
            </p>
          ))}
        </div>

        {showButton && (
          <div className="final-button-container">
            <button className="final-button" onClick={handleEnding}>
              <span className="final-button-inner">
                Forever Yours, Harshu ❤️
              </span>
              <span className="final-button-ring" />
            </button>
          </div>
        )}

        <div className="final-footer">
          <p>Made with all my love 🌹</p>
          <p className="final-small">
            © 2026 — For Nancy, From Harshu
          </p>
        </div>
      </div>

      {isEnding && (
        <div className="heartbeat-ending-container">
          <div className="giant-heart">❤️</div>
          <p className="heartbeat-text">You are my heartbeat…</p>
        </div>
      )}
    </section>
  );
}
