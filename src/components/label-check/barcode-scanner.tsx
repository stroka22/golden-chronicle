"use client";

import { useEffect, useRef, useState } from "react";
import { quietButtonClass } from "@/components/ui";

type BarcodeDetectorLike = {
  detect: (source: CanvasImageSource) => Promise<{ rawValue: string }[]>;
};

type Props = {
  onDetect: (code: string) => void;
};

export function BarcodeScanner({ onDetect }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!active) return;
    const video = videoRef.current;
    if (!video) return;
    const preview = video;

    let stream: MediaStream | null = null;
    let stopped = false;
    let timer = 0;
    let zxingStop: (() => void) | undefined;

    async function startNative(detector: BarcodeDetectorLike) {
      const tick = async () => {
        if (stopped) return;
        try {
          const codes = await detector.detect(preview);
          const value = codes[0]?.rawValue;
          if (value) {
            onDetect(value);
            setActive(false);
            return;
          }
        } catch {
          // Keep scanning.
        }
        timer = window.setTimeout(() => {
          void tick();
        }, 250);
      };
      void tick();
    }

    async function startZxing() {
      const { BrowserMultiFormatReader } = await import("@zxing/browser");
      const reader = new BrowserMultiFormatReader();
      const controls = await reader.decodeFromVideoDevice(undefined, preview, (result) => {
        const value = result?.getText();
        if (value) {
          onDetect(value);
          setActive(false);
        }
      });
      zxingStop = () => controls.stop();
    }

    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
        preview.srcObject = stream;
        await preview.play();
        const Detector = (window as Window & { BarcodeDetector?: new (options?: { formats: string[] }) => BarcodeDetectorLike })
          .BarcodeDetector;
        if (Detector) {
          await startNative(new Detector({ formats: ["ean_13", "ean_8", "upc_a", "upc_e", "code_128"] }));
        } else {
          await startZxing();
        }
      } catch {
        setError("Camera access was blocked or is unavailable. Type the barcode instead.");
        setActive(false);
      }
    }

    void start();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      zxingStop?.();
      stream?.getTracks().forEach((track) => track.stop());
      preview.srcObject = null;
    };
  }, [active, onDetect]);

  return (
    <div className="space-y-3">
      <button type="button" className={`${quietButtonClass} w-full bg-white/80 sm:w-auto`} onClick={() => setActive((value) => !value)}>
        {active ? "Stop camera" : "Scan with camera"}
      </button>
      {error ? <p className="text-sm text-[#7a3030]">{error}</p> : null}
      {active ? (
        <video
          ref={videoRef}
          className="aspect-[3/4] w-full rounded-2xl border border-[var(--gc-line)] bg-black object-cover sm:aspect-video"
          playsInline
          muted
          aria-label="Barcode camera preview"
        />
      ) : null}
    </div>
  );
}
