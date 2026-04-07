import { useState, useCallback, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import './InteractiveHearts.css';

const messages = [
  "I love you ❤️",
  "I miss you 🥺",
  "You are my everything ✨",
  "I'm sorry 💔",
  "You make me better 🌹",
  "My heart is yours 💕",
  "Forever yours 💗",
  "You're beautiful 🌸",
  "I choose you, always 💖",
  "My favorite person 🥰",
  "You're my sunshine ☀️",
  "I can't live without you 💓",
  "You are my home 🏠",
  "My Gujarati queen 👑",
  "You're worth it all 💎",
];

function FloatingClickHeart({ id, x, y, onRemove }) {
  const ref = useRef(null);
  const [message] = useState(() => messages[Math.floor(Math.random() * messages.length)]);

  useEffect(() => {
    if (!ref.current) return;
    
    const tl = gsap.timeline({
      onComplete: () => onRemove(id),
    });

    tl.fromTo(ref.current,
      { opacity: 0, scale: 0, x: x - 100, y: y - 30 },
      { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }
    )
    .to(ref.current, {
      y: y - 120,
      opacity: 0,
      scale: 0.6,
      duration: 2.5,
      ease: "power1.in",
      delay: 1,
    });
  }, [id, x, y, onRemove]);

  return (
    <div className="click-heart-message" ref={ref}>
      <span className="chm-text">{message}</span>
    </div>
  );
}

export default function InteractiveHearts() {
  const sectionRef = useRef(null);
  const [hearts, setHearts] = useState([]);
  const [visible, setVisible] = useState(false);
  const nextId = useRef(0);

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

  const handleClick = (e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = nextId.current++;
    setHearts(prev => [...prev, { id, x, y }]);
  };

  const handleRemove = useCallback((id) => {
    setHearts(prev => prev.filter(h => h.id !== id));
  }, []);

  // Pre-rendered floating hearts
  const bgHearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 30 + 15,
    delay: Math.random() * 5,
    duration: Math.random() * 4 + 4,
    opacity: Math.random() * 0.25 + 0.05,
  }));

  return (
    <section
      className="section interactive-section"
      ref={sectionRef}
      id="interactive-hearts"
      onClick={handleClick}
    >
      <div className="interactive-bg-hearts">
        {bgHearts.map(h => (
          <span
            key={h.id}
            className="bg-heart"
            style={{
              left: `${h.left}%`,
              top: `${h.top}%`,
              fontSize: `${h.size}px`,
              animationDelay: `${h.delay}s`,
              animationDuration: `${h.duration}s`,
              opacity: h.opacity,
            }}
          >
            ❤️
          </span>
        ))}
      </div>

      <div className="interactive-content">
        <h2 className="interactive-title">
          <span className="glow-text">Tap Anywhere</span>
        </h2>
        <p className="interactive-subtitle">
          Every tap reveals how I feel about you ❤️
        </p>
        <div className="tap-hint">
          <span className="tap-hint-icon">👆</span>
          <span>Tap the screen</span>
        </div>
      </div>

      {hearts.map(h => (
        <FloatingClickHeart key={h.id} {...h} onRemove={handleRemove} />
      ))}
    </section>
  );
}
