import React, { useCallback, useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import Svg, { Circle as SvgCircle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  cancelAnimation,
} from 'react-native-reanimated';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

const COLORS = [
  '#FF6584',
  '#6C63FF',
  '#FFD700',
  '#4CAF50',
  '#FF9800',
  '#00BCD4',
  '#E91E63',
];

export interface ConfettiRef {
  fire: (originX: number, originY: number) => void;
}

export const ConfettiEffect = forwardRef<ConfettiRef>((_props, ref) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  const fire = useCallback((originX: number, originY: number) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < 25; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const speed = 100 + Math.random() * 200;
      newParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 150,
        size: 4 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 0.8 + Math.random() * 0.7,
        maxLife: 0.8 + Math.random() * 0.7,
      });
    }
    particlesRef.current = newParticles;
    setParticles([...newParticles]);
    startAnimation();
  }, []);

  useImperativeHandle(ref, () => ({ fire }));

  const startAnimation = useCallback(() => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    let lastTime = Date.now();
    const animate = () => {
      const now = Date.now();
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      const gravity = 400;

      const updated = particlesRef.current
        .map((p) => ({
          ...p,
          x: p.x + p.vx * dt,
          y: p.y + p.vy * dt,
          vy: p.vy + gravity * dt,
          life: p.life - dt,
        }))
        .filter((p) => p.life > 0);

      particlesRef.current = updated;
      setParticles([...updated]);

      if (updated.length > 0) {
        animFrameRef.current = requestAnimationFrame(animate);
      }
    };
    animFrameRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  if (particles.length === 0) return null;

  const { width, height } = Dimensions.get('window');

  return (
    <Svg
      width={width}
      height={height}
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
    >
      {particles.map((p, i) => {
        const opacity = Math.max(0, Math.min(1, p.life / p.maxLife));
        return (
          <SvgCircle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.size * opacity}
            fill={p.color}
            opacity={opacity}
          />
        );
      })}
    </Svg>
  );
});

// Level-up explosion: 50 particles from screen center
export interface LevelUpExplosionRef {
  fire: () => void;
}

export const LevelUpExplosion = forwardRef<LevelUpExplosionRef>(
  (_props, ref) => {
    const [particles, setParticles] = useState<Particle[]>([]);
    const animFrameRef = useRef<number | null>(null);
    const particlesRef = useRef<Particle[]>([]);

    const EXPLOSION_COLORS = [
      '#FFD700',
      '#6C63FF',
      '#FF6584',
      '#4CAF50',
      '#FF9800',
      '#E91E63',
      '#00BCD4',
      '#9C27B0',
    ];

    const fire = useCallback(() => {
      const { width, height } = Dimensions.get('window');
      const cx = width / 2;
      const cy = height / 2;

      const newParticles: Particle[] = [];
      for (let i = 0; i < 50; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const speed = 150 + Math.random() * 300;
        const life = 1.5 + Math.random() * 1.0;
        newParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 200,
          size: 5 + Math.random() * 8,
          color:
            EXPLOSION_COLORS[
              Math.floor(Math.random() * EXPLOSION_COLORS.length)
            ],
          life,
          maxLife: life,
        });
      }
      particlesRef.current = newParticles;
      setParticles([...newParticles]);
      startAnimation();
    }, []);

    useImperativeHandle(ref, () => ({ fire }));

    const startAnimation = useCallback(() => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

      let lastTime = Date.now();
      const animate = () => {
        const now = Date.now();
        const dt = (now - lastTime) / 1000;
        lastTime = now;
        const gravity = 300;

        const updated = particlesRef.current
          .map((p) => ({
            ...p,
            x: p.x + p.vx * dt,
            y: p.y + p.vy * dt,
            vy: p.vy + gravity * dt,
            life: p.life - dt,
          }))
          .filter((p) => p.life > 0);

        particlesRef.current = updated;
        setParticles([...updated]);

        if (updated.length > 0) {
          animFrameRef.current = requestAnimationFrame(animate);
        }
      };
      animFrameRef.current = requestAnimationFrame(animate);
    }, []);

    useEffect(() => {
      return () => {
        if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      };
    }, []);

    if (particles.length === 0) return null;

    const { width, height } = Dimensions.get('window');

    return (
      <Svg
        width={width}
        height={height}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      >
        {particles.map((p, i) => {
          const opacity = Math.max(0, Math.min(1, p.life / p.maxLife));
          return (
            <SvgCircle
              key={i}
              cx={p.x}
              cy={p.y}
              r={p.size * opacity}
              fill={p.color}
              opacity={opacity}
            />
          );
        })}
      </Svg>
    );
  }
);
