import { useEffect, useRef } from 'react';

export default function StarField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let stars = [];
    let hearts = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createStars = () => {
      stars = [];
      const count = Math.floor((canvas.width * canvas.height) / 5000); 
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.5, // ABSOLUTELY STRICT TINY SIZE
          speed: Math.random() * 0.1 + 0.02,
          opacity: Math.random() * 0.5 + 0.1,
          twinkleSpeed: Math.random() * 0.01 + 0.002,
          color: Math.random() > 0.5 
            ? `rgba(200, 220, 255, ` // subtle blueish white
            : `rgba(255, 240, 250, `, // subtle pinkish white
        });
      }
    };

    const createFloatingHearts = () => {
      hearts = [];
      for (let i = 0; i < 8; i++) {
        hearts.push({
          x: Math.random() * canvas.width,
          y: canvas.height + Math.random() * 200,
          size: Math.random() * 15 + 8,
          speed: Math.random() * 0.5 + 0.2,
          sway: Math.random() * 2 - 1,
          swaySpeed: Math.random() * 0.01 + 0.005,
          opacity: Math.random() * 0.3 + 0.1,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const drawHeart = (x, y, size, opacity) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      // left curve
      ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
      // bottom left
      ctx.bezierCurveTo(-size / 2, size * 0.55, 0, size * 0.7, 0, size);
      // bottom right
      ctx.bezierCurveTo(0, size * 0.7, size / 2, size * 0.55, size / 2, topCurveHeight);
      // right curve
      ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
      ctx.fillStyle = `rgba(236, 72, 153, ${opacity * 0.5})`; // softer hearts
      ctx.fill();
      ctx.restore();
    };

    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 1;

      // Draw stars
      stars.forEach(star => {
        star.opacity += star.twinkleSpeed;
        if (star.opacity >= 1 || star.opacity <= 0.1) {
          star.twinkleSpeed *= -1;
        }
        const clampedOpacity = Math.max(0.1, Math.min(1, star.opacity));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = star.color + clampedOpacity + ')';
        ctx.fill();
      });

      // Draw floating hearts
      hearts.forEach(heart => {
        heart.y -= heart.speed;
        heart.x += Math.sin(heart.phase + time * heart.swaySpeed) * heart.sway;
        
        if (heart.y < -heart.size * 2) {
          heart.y = canvas.height + 20;
          heart.x = Math.random() * canvas.width;
        }

        drawHeart(heart.x, heart.y, heart.size, heart.opacity);
      });

      animationId = requestAnimationFrame(animate);
    };

    resize();
    createStars();
    createFloatingHearts();
    animate();

    window.addEventListener('resize', () => {
      resize();
      createStars();
      createFloatingHearts();
    });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
