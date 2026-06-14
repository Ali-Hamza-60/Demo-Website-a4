import { useEffect, useRef } from 'react';
import { useCart } from '../../context/CartContext';

interface Particle {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  el: HTMLDivElement;
}

export default function FlyingCartParticle() {
  const { state } = useCart();
  const counterRef = useRef(0);

  useEffect(() => {
    if (!state.flyTrigger) return;

    const { x, y } = state.flyTrigger;

    // Find cart icon position in DOM
    const cartBtn = document.querySelector('[aria-label="Open Cart"]');
    if (!cartBtn) return;
    const cartRect = cartBtn.getBoundingClientRect();
    const targetX = cartRect.left + cartRect.width / 2;
    const targetY = cartRect.top + cartRect.height / 2;

    const count = 6;
    const particles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: linear-gradient(135deg, #00f5ff, #0066cc);
        box-shadow: 0 0 8px #00f5ff;
        left: ${x - 5}px;
        top: ${y - 5}px;
        z-index: 9999;
        pointer-events: none;
        transition: none;
      `;
      document.body.appendChild(el);

      const angle = (i / count) * Math.PI * 2;
      const spread = 30 + Math.random() * 20;
      const midX = x + Math.cos(angle) * spread;
      const midY = y + Math.sin(angle) * spread - 20;

      particles.push({
        id: counterRef.current++,
        x,
        y,
        targetX,
        targetY,
        el,
      });

      // Animate with keyframes
      el.animate(
        [
          { transform: 'scale(1) translate(0, 0)', opacity: 1 },
          { transform: `scale(1.4) translate(${midX - x}px, ${midY - y}px)`, opacity: 0.9, offset: 0.3 },
          { transform: `scale(0.2) translate(${targetX - x}px, ${targetY - y}px)`, opacity: 0 },
        ],
        {
          duration: 700 + i * 60,
          easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          delay: i * 30,
          fill: 'forwards',
        }
      ).onfinish = () => {
        el.remove();
      };
    }

    return () => {
      particles.forEach((p) => {
        try { p.el.remove(); } catch (_) {}
      });
    };
  }, [state.flyTrigger]);

  return null;
}
