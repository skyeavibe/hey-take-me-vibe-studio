import { useEffect, useRef } from 'react';

export default function IslandBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const waveCount = 6;
    const waves = [];
    for (let i = 0; i < waveCount; i++) {
      waves.push({
        offset: Math.random() * Math.PI * 2,
        speed: 0.004 + Math.random() * 0.008,
        amp: 6 + Math.random() * 12,
        freq: 0.0015 + Math.random() * 0.0025,
        yBase: 0.5 + (i / waveCount) * 0.3,
        alpha: 0.04 + Math.random() * 0.06,
      });
    }

    const particles = [];
    for (let i = 0; i < 25; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        size: 1 + Math.random() * 2,
        speed: 0.0005 + Math.random() * 0.002,
        alpha: 0.15 + Math.random() * 0.25,
      });
    }

    const trees = [];
    const treePositions = [0.12, 0.35, 0.58, 0.78, 0.95];
    for (const tx of treePositions) {
      const treeH = 45 + Math.random() * 35;
      const leaves = [];
      const leafCount = 5 + Math.floor(Math.random() * 3);
      for (let j = 0; j < leafCount; j++) {
        const angle = (j / leafCount) * Math.PI - Math.PI * 0.35;
        const leafLen = 16 + Math.random() * 14;
        const hue = 100 + Math.random() * 30;
        const sat = 50 + Math.random() * 25;
        const lit = 35 + Math.random() * 20;
        leaves.push({ angle, leafLen, hue, sat, lit });
      }
      trees.push({ x: tx, h: treeH, leaves });
    }

    const whaleCount = 3;
    const whales = [];
    for (let i = 0; i < whaleCount; i++) {
      whales.push({
        x: -Math.random() * 300,
        y: 0.35 + Math.random() * 0.3,
        size: 20 + Math.random() * 25,
        speed: 0.15 + Math.random() * 0.25,
        direction: Math.random() > 0.5 ? 1 : -1,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.12 + Math.random() * 0.1,
      });
    }

    const birds = [];
    for (let i = 0; i < 5; i++) {
      birds.push({
        x: Math.random(),
        y: 0.1 + Math.random() * 0.2,
        size: 4 + Math.random() * 4,
        speed: 0.002 + Math.random() * 0.003,
        wingPhase: Math.random() * Math.PI * 2,
        wingSpeed: 0.03 + Math.random() * 0.02,
      });
    }

    let time = 0;

    function drawWhale(cx, cy, size, dir) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);

      ctx.beginPath();
      ctx.moveTo(-size * 1.5, 0);
      ctx.quadraticCurveTo(-size * 0.5, -size * 0.6, size * 0.3, -size * 0.2);
      ctx.quadraticCurveTo(size * 0.8, 0, size * 1.5, -size * 0.1);
      ctx.lineTo(size * 1.5, size * 0.1);
      ctx.quadraticCurveTo(size * 0.8, size * 0.05, size * 0.3, size * 0.15);
      ctx.quadraticCurveTo(-size * 0.5, size * 0.5, -size * 1.5, 0);
      ctx.closePath();

      const tailY = Math.sin(time * 0.05 + cy) * 2;
      ctx.beginPath();
      ctx.moveTo(-size * 1.5, 0);
      ctx.quadraticCurveTo(-size * 2, -size * 0.3 + tailY, -size * 2.3, -size * 0.1 + tailY);
      ctx.lineTo(-size * 2.3, size * 0.2 + tailY);
      ctx.quadraticCurveTo(-size * 2, size * 0.3 + tailY, -size * 1.5, 0);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, 0, size * 1.4, size * 0.2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawBird(cx, cy, size, wingPhase) {
      const wingAngle = Math.sin(time * 0.05 + wingPhase) * 0.4;
      ctx.save();
      ctx.translate(cx, cy);

      ctx.strokeStyle = 'rgba(40, 40, 50, 0.3)';
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.moveTo(-size, 0);
      ctx.quadraticCurveTo(-size * 0.3, -size * 0.8 * (1 + wingAngle), 0, 0);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(size, 0);
      ctx.quadraticCurveTo(size * 0.3, -size * 0.8 * (1 - wingAngle), 0, 0);
      ctx.stroke();

      ctx.restore();
    }

    function draw() {
      time++;
      const w = canvas.width;
      const h = canvas.height;

      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.55);
      skyGrad.addColorStop(0, '#4A90D9');
      skyGrad.addColorStop(0.3, '#70B8E8');
      skyGrad.addColorStop(0.6, '#A8D8F0');
      skyGrad.addColorStop(1, '#D4ECF8');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h * 0.55);

      const sunX = w * 0.8;
      const sunY = h * 0.18;
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 100);
      sunGrad.addColorStop(0, 'rgba(255, 250, 220, 0.95)');
      sunGrad.addColorStop(0.3, 'rgba(255, 235, 180, 0.4)');
      sunGrad.addColorStop(0.6, 'rgba(255, 220, 140, 0.15)');
      sunGrad.addColorStop(1, 'rgba(255, 200, 100, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 100, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 250, 230, 0.7)';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 28, 0, Math.PI * 2);
      ctx.fill();

      for (const b of birds) {
        const bx = ((b.x * w + time * b.speed * w) % (w + 100)) - 50;
        const by = b.y * h + Math.sin(time * 0.008 + b.x * 10) * 8;
        drawBird(bx, by, b.size, b.wingPhase);
      }

      const oceanY = h * 0.55;
      const oceanGrad = ctx.createLinearGradient(0, oceanY, 0, h);
      oceanGrad.addColorStop(0, '#3DB8E5');
      oceanGrad.addColorStop(0.3, '#2494C4');
      oceanGrad.addColorStop(0.6, '#1A7FA8');
      oceanGrad.addColorStop(1, '#0F5A7A');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(0, oceanY, w, h - oceanY);

      for (const wh of whales) {
        const ww = w + 400;
        wh.x += wh.speed * wh.direction;
        if (wh.x > w + 200) wh.x = -200;
        if (wh.x < -200) wh.x = w + 200;

        const wy = oceanY + (h - oceanY) * wh.y + Math.sin(time * 0.02 + wh.phase) * 8;
        ctx.fillStyle = `rgba(20, 60, 90, ${wh.alpha})`;
        drawWhale(wh.x, wy, wh.size, wh.direction);
      }

      for (const wave of waves) {
        ctx.beginPath();
        ctx.moveTo(0, oceanY + (h - oceanY) * wave.yBase);
        for (let x = 0; x <= w; x += 4) {
          const y = oceanY + (h - oceanY) * wave.yBase +
            Math.sin(x * wave.freq + time * wave.speed + wave.offset) * wave.amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = `rgba(255, 255, 255, ${wave.alpha})`;
        ctx.fill();
      }

      const oceanHighlightY = oceanY + (h - oceanY) * 0.15;
      ctx.beginPath();
      ctx.moveTo(0, oceanHighlightY);
      for (let x = 0; x <= w; x += 3) {
        const y = oceanHighlightY + Math.sin(x * 0.008 + time * 0.02) * 3;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, oceanHighlightY + 10);
      ctx.lineTo(0, oceanHighlightY + 10);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.fill();

      const islandCX = w * 0.5;
      const islandTY = oceanY + 12;
      const islandW = w * 0.5;

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 4;

      ctx.beginPath();
      ctx.ellipse(islandCX, islandTY + (h - oceanY) * 0.1, islandW * 0.5, (h - oceanY) * 0.14, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#F5DEB3';
      ctx.fill();

      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.ellipse(islandCX, islandTY + (h - oceanY) * 0.07, islandW * 0.42, (h - oceanY) * 0.08, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#7CB342';
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(islandCX, islandTY + (h - oceanY) * 0.06, islandW * 0.38, (h - oceanY) * 0.05, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#558B2F';
      ctx.fill();

      ctx.restore();

      for (const tree of trees) {
        const treeX = islandCX - islandW * 0.4 + islandW * 0.8 * tree.x;
        const treeY = islandTY + (h - oceanY) * 0.03;

        ctx.beginPath();
        ctx.moveTo(treeX - 4, treeY);
        ctx.lineTo(treeX - 2, treeY - tree.h);
        ctx.lineTo(treeX + 2, treeY - tree.h);
        ctx.lineTo(treeX + 4, treeY);
        ctx.closePath();
        ctx.fillStyle = '#5D4037';
        ctx.fill();

        const sway = Math.sin(time * 0.01 + tree.x * 5) * 2;

        for (const leaf of tree.leaves) {
          ctx.beginPath();
          ctx.moveTo(treeX, treeY - tree.h);
          const baseAngle = leaf.angle + sway * 0.03;
          const lx = treeX + Math.cos(baseAngle) * (leaf.leafLen * 1.3);
          const ly = treeY - tree.h + Math.sin(Math.abs(baseAngle)) * leaf.leafLen * 0.7 + 5;
          ctx.quadraticCurveTo(
            treeX + Math.cos(baseAngle) * leaf.leafLen * 0.6,
            treeY - tree.h - 8,
            lx, ly
          );
          ctx.fillStyle = `hsl(${leaf.hue}, ${leaf.sat + 10}%, ${leaf.lit + 8}%)`;
          ctx.fill();
        }
      }

      for (const p of particles) {
        const px = p.x * w;
        const py = p.y * h;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.fill();
        p.y -= p.speed * (h / 800);
        if (p.y < 0) {
          p.y = 1;
          p.x = Math.random();
        }
      }

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="island-background" />;
}
