"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 2;
      });
    }, 40); // 50 steps × 40ms = 2000ms
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => setFadeOut(true), 200);
      setTimeout(() => onDone(), 600);
    }
  }, [progress, onDone]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-500 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ background: "linear-gradient(135deg, #fce4ec 0%, #fdf2f8 50%, #fce4ec 100%)" }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-30 pointer-events-none"
        style={{ background: "#f8bbd0", filter: "blur(40px)" }} />
      <div className="absolute bottom-16 right-10 w-40 h-40 rounded-full opacity-20 pointer-events-none"
        style={{ background: "#f48fb1", filter: "blur(50px)" }} />

      {/* Logo + name */}
      <div className="flex flex-col items-center gap-4 mb-8">
        <Logo size={110} />
        <div className="text-center">
          <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: "#c2185b" }}>
            APD Girls Boutique
          </h1>
          <p className="text-sm mt-1" style={{ color: "#e91e8c" }}>
            It&apos;s a Baby ✨
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-56 h-2 rounded-full overflow-hidden" style={{ background: "#fce4ec" }}>
        <div
          className="h-full rounded-full transition-all duration-75 ease-linear"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(90deg, #f06292, #c2185b)",
          }}
        />
      </div>
      <p className="mt-3 text-xs" style={{ color: "#e91e8c" }}>
        Loading…
      </p>
    </div>
  );
}
