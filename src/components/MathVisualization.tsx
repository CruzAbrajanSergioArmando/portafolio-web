import React, { useRef, useEffect } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  color: string;
  history: {x: number, y: number, z: number}[];
}

const MathAttractor: React.FC<{ size?: number; speed?: number }> = ({ 
  size = 800, 
  speed = 1 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    
    // Parámetros de Lorenz
    const sigma = 10;
    const rho = 28;
    const beta = 8 / 3;
    const dt = 0.008 * speed;

    // Crear un enjambre de partículas con ligeras variaciones iniciales
    const particles: Particle[] = Array.from({ length: 40 }, (_, i) => ({
      x: 0.1 + i * 0.001, // Divergencia inicial casi imperceptible
      y: 0,
      z: 0,
      color: i % 2 === 0 ? '#06B6D4' : '#8B5CF6',
      history: []
    }));

    const project = (x: number, y: number, z: number) => {
      const scale = size / 55;
      return {
        px: canvas.width / 2 + x * scale,
        py: canvas.height / 2 + (y - z) * scale * 0.5
      };
    };

    const animate = () => {
      // Limpieza suave para efecto de persistencia (motion blur)
      ctx.fillStyle = 'rgba(10, 15, 30, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        // Ecuaciones de Lorenz
        const dx = sigma * (p.y - p.x) * dt;
        const dy = (p.x * (rho - p.z) - p.y) * dt;
        const dz = (p.x * p.y - beta * p.z) * dt;

        p.x += dx;
        p.y += dy;
        p.z += dz;

        // Guardar historial para el rastro
        p.history.push({x: p.x, y: p.y, z: p.z});
        if (p.history.length > 20) p.history.shift();

        // Dibujar rastro
        ctx.beginPath();
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.4;
        
        for (let i = 1; i < p.history.length; i++) {
          const pt1 = project(p.history[i-1].x, p.history[i-1].y, p.history[i-1].z);
          const pt2 = project(p.history[i].x, p.history[i].y, p.history[i].z);
          ctx.moveTo(pt1.px, pt1.py);
          ctx.lineTo(pt2.px, pt2.py);
        }
        ctx.stroke();

        // Dibujar partícula (cabeza) con brillo
        const head = project(p.x, p.y, p.z);
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(head.px, head.py, 1.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, [size, speed]);

  return (
    <canvas 
      ref={canvasRef} 
      width={size} 
      height={size} 
      className="mix-blend-screen"
    />
  );
};

export default MathAttractor;
