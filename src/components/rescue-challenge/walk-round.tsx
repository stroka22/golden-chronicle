"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { buttonClass, quietButtonClass } from "@/components/ui";
import type { WalkResult } from "@/lib/rescue-challenge/types";
import {
  WALK_LANES,
  WALK_SECONDS,
  applyWalkPickup,
  clampLane,
  emptyWalkResult,
  isWalkHazard,
  laneFromX,
  shiftLane,
  walkSpawnPlan,
  type WalkKind,
} from "@/lib/rescue-challenge/walk";

type Item = { id: number; lane: number; kind: WalkKind; y: number; taken: boolean };

type Engine = {
  width: number;
  height: number;
  dpr: number;
  lane: number;
  items: Item[];
  nextId: number;
  spawnIndex: number;
  elapsed: number;
  last: number;
  result: WalkResult;
  reduced: boolean;
  running: boolean;
};

const KIND_LABEL: Record<WalkKind, string> = {
  ball: "tennis ball",
  treat: "treat",
  chocolate: "chocolate wrapper",
  salt: "ice melt",
  grapes: "dropped grapes",
  squirrel: "squirrel",
};

function drawDog(context: CanvasRenderingContext2D, x: number, y: number) {
  context.fillStyle = "#b8842e";
  context.beginPath();
  context.ellipse(x - 12, y - 8, 6, 10, -0.4, 0, Math.PI * 2);
  context.ellipse(x + 12, y - 8, 6, 10, 0.4, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#d9a441";
  context.beginPath();
  context.arc(x, y, 16, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#143047";
  context.beginPath();
  context.arc(x - 5, y - 3, 1.8, 0, Math.PI * 2);
  context.arc(x + 5, y - 3, 1.8, 0, Math.PI * 2);
  context.fill();
}

function drawItem(context: CanvasRenderingContext2D, item: Item, x: number) {
  if (item.kind === "ball") {
    context.fillStyle = "#d9a441";
    context.beginPath();
    context.arc(x, item.y, 11, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#fcf7ee";
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(x - 8, item.y, 8, -0.8, 0.8);
    context.stroke();
    return;
  }
  if (item.kind === "treat") {
    context.fillStyle = "#8e2c3f";
    context.beginPath();
    context.ellipse(x, item.y, 12, 7, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#fcf7ee";
    context.beginPath();
    context.arc(x - 8, item.y, 3, 0, Math.PI * 2);
    context.arc(x + 8, item.y, 3, 0, Math.PI * 2);
    context.fill();
    return;
  }
  if (item.kind === "chocolate") {
    context.fillStyle = "#5a3418";
    context.fillRect(x - 13, item.y - 8, 26, 16);
    context.fillStyle = "#d9a441";
    context.fillRect(x - 13, item.y - 2, 26, 4);
    return;
  }
  if (item.kind === "salt") {
    context.fillStyle = "#f4f1ea";
    context.beginPath();
    context.moveTo(x - 12, item.y + 8);
    context.lineTo(x - 4, item.y - 8);
    context.lineTo(x + 3, item.y + 2);
    context.lineTo(x + 12, item.y - 6);
    context.lineTo(x + 12, item.y + 8);
    context.closePath();
    context.fill();
    context.strokeStyle = "#8aa0b8";
    context.stroke();
    return;
  }
  if (item.kind === "grapes") {
    context.fillStyle = "#5b3a78";
    context.beginPath();
    context.arc(x - 5, item.y, 6, 0, Math.PI * 2);
    context.arc(x + 5, item.y, 6, 0, Math.PI * 2);
    context.arc(x, item.y + 6, 6, 0, Math.PI * 2);
    context.fill();
    return;
  }
  context.fillStyle = "#6a4b2a";
  context.beginPath();
  context.ellipse(x, item.y, 8, 10, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.ellipse(x + 10, item.y - 8, 4, 10, 0.6, 0, Math.PI * 2);
  context.fill();
}

export function WalkRound({
  goldenName,
  onFinished,
}: {
  goldenName: string;
  onFinished: (result: WalkResult) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const rafRef = useRef<number | null>(null);
  const finishedRef = useRef(false);
  const [secondsLeft, setSecondsLeft] = useState(WALK_SECONDS);
  const [lane, setLane] = useState(1);
  const [started, setStarted] = useState(false);
  const [live, setLive] = useState("Park path ready. Start the walk, or skip to the story choices.");

  const ensureEngine = useCallback((): Engine => {
    if (!engineRef.current) {
      engineRef.current = {
        width: 320,
        height: 420,
        dpr: 1,
        lane: 1,
        items: [],
        nextId: 1,
        spawnIndex: 0,
        elapsed: 0,
        last: 0,
        result: emptyWalkResult(),
        reduced: false,
        running: false,
      };
    }
    return engineRef.current;
  }, []);

  const finish = useCallback(
    (result: WalkResult) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      const engine = engineRef.current;
      if (engine) engine.running = false;
      onFinished(result);
    },
    [onFinished],
  );

  const moveTo = useCallback(
    (nextLane: number) => {
      const engine = ensureEngine();
      engine.lane = clampLane(nextLane);
      setLane(engine.lane);
    },
    [ensureEngine],
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      ensureEngine().reduced = query.matches;
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, [ensureEngine]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!engineRef.current?.running) return;
      const key = event.key.toLowerCase();
      if (key === "arrowleft" || key === "a") {
        event.preventDefault();
        moveTo(shiftLane(engineRef.current.lane, -1));
      } else if (key === "arrowright" || key === "d") {
        event.preventDefault();
        moveTo(shiftLane(engineRef.current.lane, 1));
      } else if (key === "1" || key === "2" || key === "3") {
        event.preventDefault();
        moveTo(Number(key) - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [moveTo]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const engine = ensureEngine();
    const plan = walkSpawnPlan();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      engine.width = rect.width;
      engine.height = rect.height;
      engine.dpr = dpr;
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(wrap);

    const draw = () => {
      const { width, height, dpr } = engine;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = "#dce8d4";
      context.fillRect(0, 0, width, height);
      context.fillStyle = "#cbb892";
      context.fillRect(width * 0.08, 0, width * 0.84, height);
      for (let i = 1; i < WALK_LANES; i += 1) {
        const x = width * 0.08 + (width * 0.84 * i) / WALK_LANES;
        context.strokeStyle = "rgba(252,247,238,0.7)";
        context.setLineDash([8, 10]);
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }
      context.setLineDash([]);
      const laneWidth = (width * 0.84) / WALK_LANES;
      for (const item of engine.items) {
        if (item.taken) continue;
        const x = width * 0.08 + laneWidth * item.lane + laneWidth / 2;
        drawItem(context, item, x);
      }
      const dogX = width * 0.08 + laneWidth * engine.lane + laneWidth / 2;
      drawDog(context, dogX, height - 42);
    };

    const step = (dt: number) => {
      if (!engine.running) return;
      engine.elapsed += dt;
      setSecondsLeft(Math.max(0, Math.ceil(WALK_SECONDS - engine.elapsed)));
      const speed = engine.reduced ? 90 : 140;
      while (engine.spawnIndex < plan.length && plan[engine.spawnIndex]!.at <= engine.elapsed) {
        const spawn = plan[engine.spawnIndex]!;
        engine.items.push({
          id: engine.nextId,
          lane: spawn.lane,
          kind: spawn.kind,
          y: -16,
          taken: false,
        });
        engine.nextId += 1;
        engine.spawnIndex += 1;
      }
      const dogY = engine.height - 42;
      for (const item of engine.items) {
        if (item.taken) continue;
        item.y += speed * dt;
        if (item.lane === engine.lane && Math.abs(item.y - dogY) < 24) {
          item.taken = true;
          engine.result = applyWalkPickup(engine.result, item.kind);
          setLive(
            isWalkHazard(item.kind)
              ? `${goldenName} met a ${KIND_LABEL[item.kind]}. Steer to another lane.`
              : `${goldenName} collected a ${KIND_LABEL[item.kind]}.`,
          );
        }
      }
      engine.items = engine.items.filter((item) => item.y < engine.height + 20);
      if (engine.elapsed >= WALK_SECONDS) finish(engine.result);
    };

    const frame = (time: number) => {
      rafRef.current = requestAnimationFrame(frame);
      const delta = Math.min(Math.max((time - engine.last) / 1000, 0), 0.05);
      engine.last = time;
      step(delta);
      draw();
    };
    rafRef.current = requestAnimationFrame((time) => {
      engine.last = time;
      rafRef.current = requestAnimationFrame(frame);
    });

    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [ensureEngine, finish, goldenName]);

  function start() {
    const engine = ensureEngine();
    engine.elapsed = 0;
    engine.items = [];
    engine.spawnIndex = 0;
    engine.result = emptyWalkResult();
    engine.running = true;
    engine.last = performance.now();
    finishedRef.current = false;
    setStarted(true);
    setSecondsLeft(WALK_SECONDS);
    setLive(`${goldenName} is on the park path. Tap a lane, swipe, or use the arrow keys.`);
    canvasRef.current?.focus({ preventScroll: true });
  }

  function pointerLane(clientX: number) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    moveTo(laneFromX(clientX - rect.left, rect.width));
  }

  return (
    <section className="scroll-mt-20 rounded-2xl border border-[var(--gc-line)] bg-white/80 p-4" aria-labelledby="walk-round-heading">
      <h2 id="walk-round-heading" className="font-serif text-2xl text-[#143047]">
        Park path
      </h2>
      <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
        Guide {goldenName} for {WALK_SECONDS} seconds. Collect tennis balls and treats. Dodge chocolate wrappers, ice melt, grapes, and lunging squirrels.
      </p>
      <p className="sr-only" aria-live="polite">
        {live}
      </p>
      <div ref={wrapRef} className="mt-4">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          className="h-[300px] w-full touch-none rounded-2xl border border-[#e4d3b0] bg-[#dce8d4] sm:h-[380px]"
          aria-label={`Park path mini-round. ${goldenName} is in lane ${lane + 1} of ${WALK_LANES}.`}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            pointerLane(event.clientX);
          }}
          onPointerMove={(event) => {
            if (event.buttons === 0 && event.pointerType === "mouse") return;
            pointerLane(event.clientX);
          }}
        />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            type="button"
            className={`min-h-11 rounded-full text-sm font-semibold ${lane === index ? "bg-[#143047] text-[#fcf7ee]" : "border border-[#143047] text-[#143047]"}`}
            onClick={() => moveTo(index)}
          >
            Lane {index + 1}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">Gold ball and cranberry treat: collect. Brown bar, white salt, purple grapes, brown squirrel: dodge.</p>
      <p className="mt-1 text-sm font-semibold text-[#143047]">{started ? `${secondsLeft}s left` : "Ready when you are"}</p>
      <div className="mt-3 flex flex-col gap-2">
        {!started ? (
          <button type="button" className={buttonClass} onClick={start}>
            Start the walk
          </button>
        ) : null}
        <button type="button" className={quietButtonClass} onClick={() => finish({ collected: 0, hits: 0, skipped: true })}>
          Skip mini-game
        </button>
      </div>
    </section>
  );
}
