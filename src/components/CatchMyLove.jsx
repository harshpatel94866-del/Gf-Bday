import { useEffect, useRef, useState } from 'react';
import './CatchMyLove.css';

const MESSAGES = [
  "You're cute! ❤️",
  "I love your smile 🥰",
  "Forever mine 💍",
  "My heartbeat 💓",
  "Miss you... 🥺",
  "You're perfect ✨",
  "My baby 🌹",
  "I'm yours 🔥"
];

export default function CatchMyLove() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let hearts = [];
    let particles = [];
    let lastTime = 0;

    const resize = () => {
      if (containerRef.current) {
        canvas.width = containerRef.current.clientWidth;
        canvas.height = containerRef.current.clientHeight;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    // Heart class
    class Heart {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height; // initial random spread
      }
      reset() {
        this.size = Math.random() * 30 + 25; // made hearts bigger
        this.x = Math.random() * (canvas.width - this.size * 2) + this.size;
        this.y = -this.size * 2;
        this.speed = Math.random() * 2 + 1;
        this.sway = Math.random() * 2 - 1;
        this.phase = Math.random() * Math.PI * 2;
        this.opacity = Math.random() * 0.5 + 0.5;
        this.color = `rgba(236, 72, 153, ${this.opacity})`;
        this.active = true;
      }
      update() {
        if (!this.active) return;
        this.y += this.speed;
        this.x += Math.sin(this.phase) * this.sway;
        this.phase += 0.02;

        if (this.y > canvas.height + this.size * 2) {
          this.reset();
        }
      }
      draw() {
        if (!this.active) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.beginPath();
        const topCurveHeight = this.size * 0.3;
        ctx.moveTo(0, topCurveHeight);
        ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(-this.size / 2, this.size * 0.55, 0, this.size * 0.7, 0, this.size);
        ctx.bezierCurveTo(0, this.size * 0.7, this.size / 2, this.size * 0.55, this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
      }
      isClicked(cx, cy) {
        const dx = cx - this.x;
        const dy = cy - (this.y + this.size/2); // approximate center
        return Math.sqrt(dx * dx + dy * dy) < this.size;
      }
    }

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 8;
        this.vy = (Math.random() - 0.5) * 8;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.02;
        this.color = `hsla(${330 + Math.random()*30}, 100%, 70%, `;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.life + ')';
        ctx.fill();
      }
    }

    // Init hearts
    for (let i = 0; i < 12; i++) {
      hearts.push(new Heart());
    }

    const animate = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Spawn naturally
      hearts.forEach(h => {
        h.update();
        h.draw();
      });

      // Update particles
      particles = particles.filter(p => p.life > 0);
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      animationId = requestAnimationFrame(animate);
    };
    animationId = requestAnimationFrame(animate);

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;

      let hit = false;
      for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i];
        if (h.active && h.isClicked(cx, cy)) {
          hit = true;
          h.active = false;
          // Spawn particles
          for (let p = 0; p < 15; p++) {
            particles.push(new Particle(h.x, h.y + h.size/2));
          }
          // Reset heart after a tiny delay
          setTimeout(() => h.reset(), 500);
          break; // Only pop one heart per click
        }
      }

      if (hit) {
        setScore(s => s + 1);
        const randMsg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
        const newMsg = {
          id: Date.now() + Math.random(),
          text: randMsg,
          x: cx,
          y: cy
        };
        setMessages(prev => [...prev, newMsg]);
        
        // Remove message after animation finishes
        setTimeout(() => {
          setMessages(prev => prev.filter(m => m.id !== newMsg.id));
        }, 1500);
      }
    };

    canvas.addEventListener('click', handleClick);
    // Touch support
    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault(); // prevent scroll/zoom issue
      if (e.touches.length > 0) handleClick(e.touches[0]);
    }, {passive: false});

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('touchstart', handleClick);
    };
  }, []);

  return (
    <section className="section catch-my-love-section" id="interactive-hearts" ref={containerRef}>
      <div className="cml-header">
        <h2 className="cml-title">Catch My Love</h2>
        <p className="cml-subtitle">Tap the falling hearts ❤️</p>
        <div className="cml-score">Caught: {score}</div>
      </div>
      
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 5
        }}
      />

      {/* Message Overlay - spawns where clicked */}
      <div className="cml-messages-container">
        {messages.map(msg => (
          <div 
            key={msg.id} 
            className="cml-pop-message floating"
            style={{ left: msg.x, top: msg.y }}
          >
            {msg.text}
          </div>
        ))}
      </div>
    </section>
  );
}
