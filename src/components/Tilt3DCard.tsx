import { useState, type ReactNode } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

export function Tilt3DCard({
  children,
  className = '',
  intensity = 7,
}: Tilt3DCardProps) {
  const [transform, setTransform] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px)'
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const yRatio = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;

    const rotateY = (xRatio * intensity).toFixed(2);
    const rotateX = (-yRatio * intensity).toFixed(2);

    setTransform(
      `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0px, -2px, 10px)`
    );
  };

  const handlePointerLeave = () => {
    setTransform(
      'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px)'
    );
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transform }}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
