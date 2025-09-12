"use client";
import { cn } from "@/lib/utils";
import React, {
  useState,
  useEffect,
  useRef,
  RefObject,
  useCallback,
} from "react";

interface CelestialObject {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  twinkleSpeed: number | null;
  type: "star" | "planet";
  color?: string;
  orbit?: number;
  orbitSpeed?: number;
  angle?: number;
}

interface MilkyWayProps {
  starDensity?: number;
  planetCount?: number;
  allStarsTwinkle?: boolean;
  twinkleProbability?: number;
  minTwinkleSpeed?: number;
  maxTwinkleSpeed?: number;
  className?: string;
}

export const MilkyWayBackground: React.FC<MilkyWayProps> = ({
  starDensity = 0.00015,
  planetCount = 5,
  allStarsTwinkle = true,
  twinkleProbability = 0.7,
  minTwinkleSpeed = 0.5,
  maxTwinkleSpeed = 1,
  className,
}) => {
  const [celestialObjects, setCelestialObjects] = useState<CelestialObject[]>([]);
  const canvasRef: RefObject<HTMLCanvasElement> = useRef<HTMLCanvasElement>(null);

  const planetColors = [
    "#FF6B6B", // Red planet
    "#4ECDC4", // Blue-green planet
    "#FFD93D", // Yellow planet
    "#95A5A6", // Grey planet
    "#8E44AD", // Purple planet
  ];

  const generateCelestialObjects = useCallback(
    (width: number, height: number): CelestialObject[] => {
      const area = width * height;
      const numStars = Math.floor(area * starDensity);
      const objects: CelestialObject[] = [];

      // Generate stars
      for (let i = 0; i < numStars; i++) {
        const shouldTwinkle = allStarsTwinkle || Math.random() < twinkleProbability;
        objects.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 0.05 + 0.5,
          opacity: Math.random() * 0.5 + 0.5,
          twinkleSpeed: shouldTwinkle
            ? minTwinkleSpeed + Math.random() * (maxTwinkleSpeed - minTwinkleSpeed)
            : null,
          type: "star",
        });
      }

      // Generate planets
      const centerX = width / 2;
      const centerY = height / 2;

      for (let i = 0; i < planetCount; i++) {
        objects.push({
          x: centerX,
          y: centerY,
          radius: Math.random() * 8 + 4, // Larger radius for planets
          opacity: 1,
          twinkleSpeed: null,
          type: "planet",
          color: planetColors[i % planetColors.length],
          orbit: (i + 1) * 50, // Different orbit radiuses
          orbitSpeed: 0.0001 / (i + 1), // Different orbit speeds
          angle: Math.random() * Math.PI * 2,
        });
      }

      return objects;
    },
    [
      starDensity,
      allStarsTwinkle,
      twinkleProbability,
      minTwinkleSpeed,
      maxTwinkleSpeed,
    ]
  );

  useEffect(() => {
    const updateCanvas = () => {
      if (canvasRef.current) {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const { width, height } = canvas.getBoundingClientRect();
        canvas.width = width;
        canvas.height = height;
        setCelestialObjects(generateCelestialObjects(width, height));
      }
    };

    updateCanvas();

    const resizeObserver = new ResizeObserver(updateCanvas);
    if (canvasRef.current) {
      resizeObserver.observe(canvasRef.current);
    }

    return () => {
      if (canvasRef.current) {
        resizeObserver.unobserve(canvasRef.current);
      }
    };
  }, [generateCelestialObjects]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Create milky way gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width / 2
      );
      gradient.addColorStop(0, "rgba(25, 25, 112, 0.2)");
      gradient.addColorStop(0.5, "rgba(0, 0, 30, 0.1)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      celestialObjects.forEach((object) => {
        if (object.type === "star") {
          ctx.beginPath();
          ctx.arc(object.x, object.y, object.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${object.opacity})`;
          ctx.fill();

          if (object.twinkleSpeed !== null) {
            object.opacity =
              0.5 +
              Math.abs(Math.sin((Date.now() * 0.001) / object.twinkleSpeed) * 0.5);
          }
        } else if (
          object.type === "planet" &&
          object.orbit &&
          object.orbitSpeed &&
          object.angle !== undefined
        ) {
          // Update planet position
          object.angle += object.orbitSpeed;
          const planetX =
            canvas.width / 2 + Math.cos(object.angle) * object.orbit;
          const planetY =
            canvas.height / 2 + Math.sin(object.angle) * object.orbit;

          // Draw orbit path
          ctx.beginPath();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
          ctx.arc(canvas.width / 2, canvas.height / 2, object.orbit, 0, Math.PI * 2);
          ctx.stroke();

          // Draw planet
          ctx.beginPath();
          ctx.arc(planetX, planetY, object.radius, 0, Math.PI * 2);
          ctx.fillStyle = object.color || "white";
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [celestialObjects]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("h-full w-full absolute inset-0", className)}
    />
  );
};
