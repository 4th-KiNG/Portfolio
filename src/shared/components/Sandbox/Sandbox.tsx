"use client";

import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { mongo, nest, next, node, postgres, react, redux, ts } from "@/assets/images";
import { getRandomInt } from "@/lib/utils";
import { useMediaQuery } from "@/shared/hooks";
import styles from "./Sandbox.module.scss";

const WIDTH = 480;
const HEIGHT = 300;
const RADIUS = 30;

const LOGOS = [react, ts, next, redux, nest, postgres, node, mongo];

const Sandbox = () => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const isLargeScreen = useMediaQuery("(min-width: 1081px)");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !isLargeScreen || !sceneRef.current) return;

    const engine = Matter.Engine.create();
    const render = Matter.Render.create({
      element: sceneRef.current,
      engine,
      options: {
        width: WIDTH,
        height: HEIGHT,
        wireframes: false,
        background: "rgba(17, 34, 64, 0.6)",
      },
    });

    const ground = Matter.Bodies.rectangle(WIDTH / 2, HEIGHT + 30, WIDTH * 2, 60, {
      isStatic: true,
    });
    const leftWall = Matter.Bodies.rectangle(-30, HEIGHT / 2, 60, HEIGHT * 2, {
      isStatic: true,
    });
    const rightWall = Matter.Bodies.rectangle(WIDTH + 30, HEIGHT / 2, 60, HEIGHT * 2, {
      isStatic: true,
    });
    const ceiling = Matter.Bodies.rectangle(WIDTH / 2, -30, WIDTH * 2, 60, {
      isStatic: true,
    });

    const balls = LOGOS.map((logo) =>
      Matter.Bodies.circle((WIDTH / 4) * getRandomInt(5), 50 * getRandomInt(4), RADIUS, {
        density: 0.04,
        render: {
          sprite: {
            texture: logo.src,
            xScale: (RADIUS * 2) / logo.width,
            yScale: (RADIUS * 2) / logo.height,
          },
        },
      }),
    );

    Matter.World.add(engine.world, [ground, leftWall, rightWall, ceiling, ...balls]);

    const mouse = Matter.Mouse.create(render.canvas);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    });
    Matter.World.add(engine.world, mouseConstraint);

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);
    Matter.Render.run(render);

    return () => {
      Matter.Runner.stop(runner);
      Matter.Render.stop(render);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
      render.canvas.remove();
      render.textures = {};
    };
  }, [mounted, isLargeScreen]);

  if (!mounted || !isLargeScreen) return null;

  return <div ref={sceneRef} className={styles.scene} aria-hidden="true" />;
};

export default Sandbox;
