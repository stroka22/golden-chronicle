"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from "react";
import { buttonClass, quietButtonClass } from "@/components/ui";
import { recordFetchResult } from "@/lib/games/fetch";
import { fetchStore } from "@/lib/games/stores";
import { useBrowserStore } from "@/lib/tools/browser-store";
import { GamesDataNote } from "./games-data-note";
import { panelClass } from "./game-page";

const ROUND_SECONDS = 30;
const PLAYER_RADIUS = 16;
const BALL_RADIUS = 9;
const PLAYER_SPEED = 240;
const WALL_BOUNCE = 0.6;
const CATCH_PAD = 4;

type Phase = "idle" | "running" | "paused" | "over";

type Ball = { x: number; y: number; vx: number; vy: number; resting: boolean };

type Particle = { x: number; y: number; vx: number; vy: number; life: number };

type Engine = {
  width: number; height: number; dpr: number;
  player: { x: number; y: number };
  ball: Ball | null;
  spawnAfter: number;
  particles: Particle[];
  keys: Set<string>;
  pointer: { active: boolean; x: number; y: number };
  reduced: boolean;
  elapsed: number;
  score: number;
  last: number;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** New ball at a random spot near the top, given a push so it bounces briefly, then rests. */
function spawnBall(engine: Engine): void {
  const factor = engine.reduced ? 0.6 : 1;
  engine.ball = {
    x: BALL_RADIUS + 12 + Math.random() * Math.max(1, engine.width - 2 * (BALL_RADIUS + 12)),
    y: BALL_RADIUS + 12,
    vx: (Math.random() * 2 - 1) * 130 * factor,
    vy: (70 + Math.random() * 90) * factor,
    resting: false,
  };
}

function drawBall(context: CanvasRenderingContext2D, ball: Ball): void {
  context.fillStyle = "#143047";
  context.beginPath();
  context.arc(ball.x, ball.y, BALL_RADIUS, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#fcf7ee";
  context.lineWidth = 1.8;
  context.beginPath();
  context.arc(ball.x - BALL_RADIUS * 1.35, ball.y, BALL_RADIUS * 1.05, -0.85, 0.85);
  context.stroke();
  context.beginPath();
  context.arc(ball.x + BALL_RADIUS * 1.35, ball.y, BALL_RADIUS * 1.05, Math.PI - 0.85, Math.PI + 0.85);
  context.stroke();
}

/** Abstract vector golden: warm-gold body circle, darker ears and tail, navy nose and eyes. */
function drawDog(context: CanvasRenderingContext2D, x: number, y: number): void {
  context.fillStyle = "#b8842e";
  context.beginPath();
  context.ellipse(x, y + PLAYER_RADIUS + 2, 3, 7, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.ellipse(x - 11, y - 9, 5, 8, -0.5, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.ellipse(x + 11, y - 9, 5, 8, 0.5, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#d9a441";
  context.beginPath();
  context.arc(x, y, PLAYER_RADIUS, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#b8842e";
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = "#143047";
  context.beginPath();
  context.arc(x - 5, y - 6, 1.8, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.arc(x + 5, y - 6, 1.8, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.arc(x, y - 12, 3, 0, Math.PI * 2);
  context.fill();
}

function drawFrame(context: CanvasRenderingContext2D, engine: Engine): void {
  const { width, height, dpr } = engine;
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#fcf7ee";
  context.fillRect(0, 0, width, height);
  context.strokeStyle = "#e4d3b0";
  context.lineWidth = 2;
  context.strokeRect(1, 1, width - 2, height - 2);
  context.setLineDash([6, 8]);
  context.strokeStyle = "rgba(217, 164, 65, 0.55)";
  context.strokeRect(10, 10, width - 20, height - 20);
  context.setLineDash([]);
  for (const particle of engine.particles) {
    context.globalAlpha = clamp(particle.life * 2, 0, 1);
    context.fillStyle = "#d9a441";
    context.beginPath();
    context.arc(particle.x, particle.y, 2.5, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
  if (engine.ball) drawBall(context, engine.ball);
  drawDog(context, engine.player.x, engine.player.y);
}

/** Advance the simulation by delta-time seconds. All motion is dt-scaled. */
function stepEngine(
  engine: Engine,
  dt: number,
  hooks: { onScore: (score: number) => void; onSecond: (secondsLeft: number) => void; onEnd: () => void },
): void {
  engine.elapsed += dt;
  const remaining = Math.max(0, ROUND_SECONDS - engine.elapsed);
  const secondsLeft = Math.ceil(remaining);
  hooks.onSecond(secondsLeft);
  if (remaining <= 0) {
    hooks.onEnd();
    return;
  }

  const speed = PLAYER_SPEED * (engine.reduced ? 0.8 : 1);
  let dx = 0;
  let dy = 0;
  if (engine.keys.has("arrowleft") || engine.keys.has("a")) dx -= 1;
  if (engine.keys.has("arrowright") || engine.keys.has("d")) dx += 1;
  if (engine.keys.has("arrowup") || engine.keys.has("w")) dy -= 1;
  if (engine.keys.has("arrowdown") || engine.keys.has("s")) dy += 1;
  if (engine.pointer.active) {
    const px = engine.pointer.x - engine.player.x;
    const py = engine.pointer.y - engine.player.y;
    const distance = Math.hypot(px, py);
    if (distance > 4) {
      dx = px / distance;
      dy = py / distance;
    }
  } else if (dx !== 0 || dy !== 0) {
    const length = Math.hypot(dx, dy);
    dx /= length;
    dy /= length;
  }
  engine.player.x = clamp(engine.player.x + dx * speed * dt, PLAYER_RADIUS, engine.width - PLAYER_RADIUS);
  engine.player.y = clamp(engine.player.y + dy * speed * dt, PLAYER_RADIUS, engine.height - PLAYER_RADIUS);

  const ball = engine.ball;
  if (ball && !ball.resting) {
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    const drag = Math.exp(-1.6 * dt);
    ball.vx *= drag;
    ball.vy *= drag;
    if (ball.x < BALL_RADIUS) { ball.x = BALL_RADIUS; ball.vx = Math.abs(ball.vx) * WALL_BOUNCE; }
    if (ball.x > engine.width - BALL_RADIUS) { ball.x = engine.width - BALL_RADIUS; ball.vx = -Math.abs(ball.vx) * WALL_BOUNCE; }
    if (ball.y < BALL_RADIUS) { ball.y = BALL_RADIUS; ball.vy = Math.abs(ball.vy) * WALL_BOUNCE; }
    if (ball.y > engine.height - BALL_RADIUS) { ball.y = engine.height - BALL_RADIUS; ball.vy = -Math.abs(ball.vy) * WALL_BOUNCE; }
    if (Math.hypot(ball.vx, ball.vy) < 14) {
      ball.vx = 0;
      ball.vy = 0;
      ball.resting = true;
    }
  }

  if (engine.ball) {
    const distance = Math.hypot(engine.player.x - engine.ball.x, engine.player.y - engine.ball.y);
    if (distance <= PLAYER_RADIUS + BALL_RADIUS + CATCH_PAD) {
      engine.score += 1;
      engine.spawnAfter = engine.elapsed + 0.35;
      if (!engine.reduced) {
        for (let index = 0; index < 12; index += 1) {
          const angle = (Math.PI * 2 * index) / 12;
          engine.particles.push({
            x: engine.ball.x,
            y: engine.ball.y,
            vx: Math.cos(angle) * 90,
            vy: Math.sin(angle) * 90,
            life: 0.5,
          });
        }
      }
      engine.ball = null;
      hooks.onScore(engine.score);
    }
  } else if (engine.elapsed >= engine.spawnAfter) {
    spawnBall(engine);
  }

  engine.particles = engine.particles.filter((particle) => particle.life > 0);
  for (const particle of engine.particles) {
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.vx *= 0.9;
    particle.vy *= 0.9;
    particle.life -= dt;
  }
}

const MOVEMENT_KEYS = new Set(["arrowleft", "arrowright", "arrowup", "arrowdown", "a", "d", "w", "s"]);

const CANVAS_LABEL = "Fetch game canvas, a top-down yard drawn as a cream field with a dashed border. A simple vector golden retriever (gold circle with ears) moves to catch a navy ball. Move with arrow keys or W, A, S, D, or press and hold on the canvas to steer toward your finger.";

/** Lazily create the engine so no game state exists during server rendering. */
function ensureEngine(ref: RefObject<Engine | null>): Engine {
  if (ref.current === null) {
    ref.current = {
      width: 600, height: 400, dpr: 1,
      player: { x: 300, y: 200 },
      ball: null,
      spawnAfter: 0,
      particles: [],
      keys: new Set<string>(),
      pointer: { active: false, x: 0, y: 0 },
      reduced: false,
      elapsed: 0,
      score: 0,
      last: 0,
    };
  }
  return ref.current;
}

export function FetchGame() {
  const { value: state, ready, error, setValue, clear } = useBrowserStore(fetchStore);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const rafRef = useRef<number | null>(null);
  const phaseRef = useRef<Phase>("idle");
  const [phase, setPhase] = useState<Phase>("idle");
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(ROUND_SECONDS);

  const pauseRound = useCallback(() => {
    const engine = ensureEngine(engineRef);
    engine.keys.clear();
    engine.pointer.active = false;
    phaseRef.current = "paused";
    setPhase("paused");
  }, []);

  const resumeRound = useCallback(() => {
    ensureEngine(engineRef).last = performance.now();
    phaseRef.current = "running";
    setPhase("running");
  }, []);

  const startRound = useCallback(() => {
    const engine = ensureEngine(engineRef);
    engine.elapsed = 0;
    engine.score = 0;
    engine.particles = [];
    engine.keys.clear();
    engine.pointer.active = false;
    engine.player.x = engine.width / 2;
    engine.player.y = engine.height / 2;
    engine.spawnAfter = 0;
    spawnBall(engine);
    engine.last = performance.now();
    setScore(0);
    setSecondsLeft(ROUND_SECONDS);
    phaseRef.current = "running";
    setPhase("running");
    canvasRef.current?.focus();
  }, []);

  // Keyboard: arrows/WASD steer, Escape pauses or resumes.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (phaseRef.current === "running") pauseRound();
        else if (phaseRef.current === "paused") resumeRound();
        return;
      }
      const key = event.key.toLowerCase();
      if (phaseRef.current !== "running" || !MOVEMENT_KEYS.has(key)) return;
      event.preventDefault();
      ensureEngine(engineRef).keys.add(key);
    }
    function onKeyUp(event: KeyboardEvent) {
      engineRef.current?.keys.delete(event.key.toLowerCase());
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [pauseRound, resumeRound]);

  // Respect prefers-reduced-motion: gentler ball speed, no catch particles.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => { ensureEngine(engineRef).reduced = query.matches; };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  // Pause politely when the tab is hidden.
  useEffect(() => {
    function onVisibilityChange() {
      if (document.hidden && phaseRef.current === "running") pauseRound();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [pauseRound]);

  // Canvas setup: devicePixelRatio scaling, responsive size, rAF loop, cleanup.
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const engine = ensureEngine(engineRef);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      engine.width = rect.width;
      engine.height = rect.height;
      engine.dpr = dpr;
      engine.player.x = clamp(engine.player.x, PLAYER_RADIUS, engine.width - PLAYER_RADIUS);
      engine.player.y = clamp(engine.player.y, PLAYER_RADIUS, engine.height - PLAYER_RADIUS);
      if (engine.ball) {
        engine.ball.x = clamp(engine.ball.x, BALL_RADIUS, engine.width - BALL_RADIUS);
        engine.ball.y = clamp(engine.ball.y, BALL_RADIUS, engine.height - BALL_RADIUS);
      }
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const hooks = {
      onScore: setScore,
      onSecond: setSecondsLeft,
      onEnd: () => {
        engine.keys.clear();
        engine.pointer.active = false;
        setSecondsLeft(0);
        phaseRef.current = "over";
        setPhase("over");
        setValue((current) => recordFetchResult(current, engine.score));
      },
    };

    const frame = (time: number) => {
      rafRef.current = requestAnimationFrame(frame);
      const delta = Math.min(Math.max((time - engine.last) / 1000, 0), 0.05);
      engine.last = time;
      if (phaseRef.current === "running") stepEngine(engine, delta, hooks);
      drawFrame(context, engine);
    };

    rafRef.current = requestAnimationFrame((time) => {
      engine.last = time;
      rafRef.current = requestAnimationFrame(frame);
    });

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      observer.disconnect();
    };
  }, [setValue]);

  function updatePointer(event: ReactPointerEvent<HTMLCanvasElement>) {
    const engine = ensureEngine(engineRef);
    const rect = event.currentTarget.getBoundingClientRect();
    engine.pointer.x = event.clientX - rect.left;
    engine.pointer.y = event.clientY - rect.top;
  }

  return <div className="space-y-6">
    <GamesDataNote ready={ready} error={error} onReset={() => { clear(); }} scopeLabel="this game’s saved scores" scopeNote="Your best catch count is reset; a round in progress keeps running." />
    <section className={panelClass} aria-labelledby="fetch-heading">
      <h2 id="fetch-heading" className="text-2xl">Fetch</h2>
      <p className="mt-3 text-sm leading-7">A 30-second round. The ball drops in, rolls and bounces briefly, then rests — reach it to score a catch, and a new ball drops in. Best catch count is saved in this browser.</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {phase === "idle" ? <button type="button" className={buttonClass} onClick={startRound}>Start the round</button> : null}
        {phase === "running" ? <button type="button" className={quietButtonClass} onClick={pauseRound}>Pause</button> : null}
        {phase === "paused" ? <button type="button" className={buttonClass} onClick={resumeRound}>Resume</button> : null}
        {phase !== "idle" ? <button type="button" className={quietButtonClass} onClick={startRound}>{phase === "over" ? "Play again" : "Restart"}</button> : null}
        <p className="text-sm font-semibold">Best: {state.best} {state.best === 1 ? "catch" : "catches"}</p>
      </div>
      <p role="status" aria-live="polite" aria-atomic="true" className="mt-3 text-sm font-semibold">
        {phase === "running"
          ? `Score ${score}. ${secondsLeft} ${secondsLeft === 1 ? "second" : "seconds"} left.`
          : phase === "paused"
            ? `Paused at score ${score}, ${secondsLeft} seconds left. Resume, or press Escape.`
            : phase === "over"
              ? `Round over: ${score} ${score === 1 ? "catch" : "catches"}. Best: ${state.best}.`
              : `Ready when you are: a 30-second round, best so far ${state.best}.`}
      </p>
      <div ref={containerRef} className="relative mt-5 w-full overflow-hidden rounded-2xl border border-[var(--gc-line)]" style={{ aspectRatio: "3 / 2" }}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={CANVAS_LABEL}
          tabIndex={0}
          className="absolute inset-0 block h-full w-full"
          style={{ touchAction: phase === "running" ? "none" : "auto" }}
          onPointerDown={(event) => {
            if (phaseRef.current !== "running") return;
            updatePointer(event);
            ensureEngine(engineRef).pointer.active = true;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (engineRef.current?.pointer.active) updatePointer(event);
          }}
          onPointerUp={() => { if (engineRef.current) engineRef.current.pointer.active = false; }}
          onPointerCancel={() => { if (engineRef.current) engineRef.current.pointer.active = false; }}
        />
        {phase !== "running" ? <div className="absolute inset-0 flex items-center justify-center bg-[rgba(248,242,231,0.85)] p-4 text-center">
          <div>
            <p className="font-serif text-2xl text-[#143047]">
              {phase === "over" ? `Round over — ${score} ${score === 1 ? "catch" : "catches"}` : phase === "paused" ? "Paused" : "Fetch!"}
            </p>
            <p className="mt-2 text-sm leading-6">
              {phase === "over" ? "Press Play again for another 30-second round." : phase === "paused" ? "Resume, press Escape, or restart the round." : "Arrow keys or W, A, S, D to move. On touch, press and hold on the yard to steer."}
            </p>
          </div>
        </div> : null}
      </div>
      <p className="mt-4 text-sm leading-7">Controls: arrow keys or W, A, S, D; Escape pauses; press and hold on the canvas to steer toward your finger or pointer. If your device is set to reduced motion, the ball moves more gently and catch particles are dropped — the game stays fully playable.</p>
    </section>
  </div>;
}
