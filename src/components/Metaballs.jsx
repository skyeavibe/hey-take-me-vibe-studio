import { useEffect, useRef } from 'react';

export default function Metaballs() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const balls = [];
    const NUM_BALLS = 8;

    const mouse = { x: -1000, y: -1000 };

    const handleMouse = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleTouch = (e) => {
      const t = e.touches[0];
      if (t) {
        mouse.x = t.clientX;
        mouse.y = t.clientY;
      }
    };

    window.addEventListener('mousemove', handleMouse);
    window.addEventListener('touchmove', handleTouch);
    window.addEventListener('touchstart', handleTouch);

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < NUM_BALLS; i++) {
      balls.push({
        x: mouse.x,
        y: mouse.y,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        radius: 30 + Math.random() * 40,
        offsetX: (Math.random() - 0.5) * 200,
        offsetY: (Math.random() - 0.5) * 200,
        lag: 0.03 + Math.random() * 0.04,
      });
    }

    let time = 0;

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      time += 0.01;

      for (const b of balls) {
        const targetX = mouse.x + b.offsetX + Math.sin(time + b.radius) * 30;
        const targetY = mouse.y + b.offsetY + Math.cos(time + b.radius * 0.7) * 30;

        b.vx += (targetX - b.x) * b.lag;
        b.vy += (targetY - b.y) * b.lag;
        b.vx *= 0.9;
        b.vy *= 0.9;
        b.x += b.vx;
        b.y += b.vy;

        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
        grad.addColorStop(0, 'rgba(120, 220, 255, 0.9)');
        grad.addColorStop(0.4, 'rgba(80, 200, 240, 0.6)');
        grad.addColorStop(1, 'rgba(80, 200, 240, 0)');

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('touchmove', handleTouch);
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="metaballs-canvas"
    />
  );
}
