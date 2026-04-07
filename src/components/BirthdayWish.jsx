import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './BirthdayWish.css';

const confettiColors = ['#ec4899', '#a855f7', '#f43f5e', '#f472b6', '#c084fc', '#fbbf24', '#fb7185', '#d8b4fe'];

function Confetti({ count = 60 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    for (let i = 0; i < count; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 300,
        width: Math.random() * 10 + 5,
        height: Math.random() * 6 + 3,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        speed: Math.random() * 3 + 1.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.1,
        sway: Math.random() * 2 - 1,
        opacity: Math.random() * 0.7 + 0.3,
      });
    }

    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.y += p.speed;
        p.x += Math.sin(p.y * 0.01) * p.sway;
        p.angle += p.spin;

        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        ctx.restore();
      });
      animId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animId);
  }, [count]);

  return (
    <canvas ref={canvasRef} className="confetti-canvas" />
  );
}

function FloatingHearts() {
  const [hearts] = useState(() => 
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: Math.random() * 6 + 6,
      size: Math.random() * 20 + 12,
      opacity: Math.random() * 0.4 + 0.1,
    }))
  );

  return (
    <div className="floating-hearts-container">
      {hearts.map(h => (
        <span
          key={h.id}
          className="floating-heart"
          style={{
            left: `${h.left}%`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            fontSize: `${h.size}px`,
            opacity: h.opacity,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}

export default function BirthdayWish() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const tl = gsap.timeline();
    tl.fromTo(titleRef.current,
      { opacity: 0, y: 60, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "back.out(1.7)" }
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.4"
    );
  }, [isVisible]);

  return (
    <section className="section birthday-wish" ref={sectionRef} id="birthday-wish">
      {isVisible && <Confetti />}
      {isVisible && <FloatingHearts />}
      
      <div className="bday-ambient-glow" />
      
      <div className="birthday-content">
        <div className="birthday-emoji-row">🎂 🎉 🎁</div>
        
        <h1 className="birthday-title" ref={titleRef}>
          <span className="birthday-title-line">Happy Birthday</span>
          <span className="birthday-name glow-text">Nancy</span>
          <span className="birthday-hearts">💖✨💖</span>
        </h1>
        
        <p className="birthday-subtitle" ref={subtitleRef}>
          To the most beautiful part of my life
        </p>
        
        <div className="birthday-age-badge">
          <span className="age-number">19</span>
          <span className="age-text">& more beautiful than ever</span>
        </div>
        
        <div className="birthday-sparkle-row">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="sparkle" style={{ animationDelay: `${i * 0.3}s` }}>✨</span>
          ))}
        </div>
      </div>
    </section>
  );
}
