"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import Script from "next/script";

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    Hands: any;
    Camera: any;
  }
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  life: number;
  decay: number;
  color: number[];
  rotation: number;
  rotSpeed: number;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}

const PETAL_COLORS = [
  [255, 180, 200],
  [255, 200, 220],
  [255, 160, 180],
  [230, 150, 200],
  [255, 220, 230],
];

function createParticle(canvasW: number, canvasH: number): Particle {
  const color = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
  return {
    x: Math.random() * canvasW,
    y: canvasH + 10,
    size: Math.random() * 4 + 2,
    speedY: -(Math.random() * 2 + 0.5),
    speedX: (Math.random() - 0.5) * 1.5,
    opacity: Math.random() * 0.6 + 0.2,
    life: 1,
    decay: Math.random() * 0.005 + 0.003,
    color,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.05,
  };
}

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const webcamRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const openRatioRef = useRef(0);
  const smoothRatioRef = useRef(0);
  const videoReadyRef = useRef(false);
  const animFrameRef = useRef<number>(0);
  const usingFallbackRef = useRef(false);
  const displayRatioRef = useRef(0);
  const bloomRef = useRef<HTMLDivElement>(null);
  const bgBloomRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const [scriptsLoaded, setScriptsLoaded] = useState(0);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [statusText, setStatusText] = useState("초기화 중...");
  const [statusActive, setStatusActive] = useState(false);
  const [statusFallback, setStatusFallback] = useState(false);

  // ── Finger open ratio calculation ──
  const calcOpenRatio = useCallback((landmarks: any[]) => {
    const tips = [4, 8, 12, 16, 20];
    const pips = [3, 6, 10, 14, 18];
    const mcps = [2, 5, 9, 13, 17];
    const wrist = landmarks[0];
    let openCount = 0;

    // Thumb
    const thumbTip = landmarks[4];
    const thumbIp = landmarks[3];
    const thumbTipDist = Math.hypot(thumbTip.x - wrist.x, thumbTip.y - wrist.y);
    const thumbIpDist = Math.hypot(thumbIp.x - wrist.x, thumbIp.y - wrist.y);
    if (thumbTipDist > thumbIpDist) openCount++;

    // Other 4 fingers
    for (let i = 1; i < 5; i++) {
      if (landmarks[tips[i]].y < landmarks[pips[i]].y) openCount++;
    }

    // Angle-based ratio
    let angleSum = 0;
    for (let i = 1; i < 5; i++) {
      const mcp = landmarks[mcps[i]];
      const pip = landmarks[pips[i]];
      const tip = landmarks[tips[i]];
      const v1 = { x: mcp.x - pip.x, y: mcp.y - pip.y };
      const v2 = { x: tip.x - pip.x, y: tip.y - pip.y };
      const dot = v1.x * v2.x + v1.y * v2.y;
      const mag1 = Math.hypot(v1.x, v1.y);
      const mag2 = Math.hypot(v2.x, v2.y);
      const angle = Math.acos(clamp(dot / (mag1 * mag2 + 1e-6), -1, 1));
      angleSum += angle / Math.PI;
    }

    const discreteRatio = openCount / 5;
    const angleRatio = angleSum / 4;
    return clamp(discreteRatio * 0.4 + angleRatio * 0.6, 0, 1);
  }, []);

  // ── Fallback: mouse / touch ──
  const initFallback = useCallback(() => {
    usingFallbackRef.current = true;
    setStatusFallback(true);
    setStatusText("마우스/터치 모드");

    const onMouseMove = (e: MouseEvent) => {
      openRatioRef.current = clamp(1 - e.clientY / window.innerHeight, 0, 1);
    };
    document.addEventListener("mousemove", onMouseMove);

    let touchStartY = 0;
    let touchRatio = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
      touchRatio = smoothRatioRef.current;
    };
    const onTouchMove = (e: TouchEvent) => {
      const dy = touchStartY - e.touches[0].clientY;
      openRatioRef.current = clamp(touchRatio + dy / (window.innerHeight * 0.5), 0, 1);
    };
    const onTouchEnd = (e: TouchEvent) => {
      const movedY = Math.abs(touchStartY - e.changedTouches[0].clientY);
      if (movedY < 10) {
        openRatioRef.current = smoothRatioRef.current < 0.5 ? 1 : 0;
      }
    };

    document.addEventListener("touchstart", onTouchStart);
    document.addEventListener("touchmove", onTouchMove);
    document.addEventListener("touchend", onTouchEnd);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  // ── Hand tracking init ──
  const initHandTracking = useCallback(async () => {
    if (!window.Hands || !window.Camera) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
      });
      if (webcamRef.current) {
        webcamRef.current.srcObject = stream;
      }

      const hands = new window.Hands({
        locateFile: (file: string) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
      });

      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.5,
      });

      hands.onResults((results: any) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
          openRatioRef.current = calcOpenRatio(results.multiHandLandmarks[0]);
        }
      });

      const camera = new window.Camera(webcamRef.current, {
        onFrame: async () => {
          if (webcamRef.current) {
            await hands.send({ image: webcamRef.current });
          }
        },
        width: 640,
        height: 480,
      });
      await camera.start();

      setStatusActive(true);
      setStatusText("손 인식 활성");
    } catch {
      initFallback();
    }
  }, [calcOpenRatio, initFallback]);

  // ── Animation loop ──
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      const video = videoRef.current;
      const target = openRatioRef.current;
      let smooth = smoothRatioRef.current;

      // Lerp
      smooth = lerp(smooth, target, 0.1);
      if (Math.abs(smooth - target) < 0.001) smooth = target;
      smoothRatioRef.current = smooth;

      // Update video
      if (video && videoReadyRef.current && video.duration) {
        const targetTime = smooth * video.duration;
        if (Math.abs(video.currentTime - targetTime) > 0.01) {
          video.currentTime = targetTime;
        }
      }

      // Spawn particles
      if (smooth > 0.2) {
        const spawnCount = Math.floor(smooth * 3);
        for (let i = 0; i < spawnCount; i++) {
          if (particlesRef.current.length < 150) {
            particlesRef.current.push(createParticle(canvas.width, canvas.height));
          }
        }
      }

      // Draw particles
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.speedX + Math.sin(p.rotation) * 0.3;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;
        p.life -= p.decay;
        if (p.life <= 0) return false;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.life * p.opacity * smooth;
        ctx.fillStyle = `rgb(${p.color[0]}, ${p.color[1]}, ${p.color[2]})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 1.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return true;
      });

      // Update DOM directly (no React re-render)
      displayRatioRef.current = smooth;
      if (bgBloomRef.current) bgBloomRef.current.style.opacity = String(smooth);
      if (progressRef.current) progressRef.current.style.width = `${smooth * 100}%`;
      if (bloomRef.current) {
        bloomRef.current.style.opacity = smooth > 0.8 ? String(((smooth - 0.8) / 0.2) * 0.6) : "0";
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // ── Video ready ──
  const handleVideoLoaded = useCallback(() => {
    if (videoReadyRef.current) return; // prevent double-fire
    videoReadyRef.current = true;
    setVideoLoaded(true);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, []);

  // ── Force dismiss loading after timeout ──
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!videoReadyRef.current) {
        setVideoLoaded(true); // dismiss loading overlay regardless
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  // ── Also listen for canplaythrough as backup event ──
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onCanPlay = () => handleVideoLoaded();
    video.addEventListener("canplaythrough", onCanPlay);
    // If video is already ready (cached)
    if (video.readyState >= 3) handleVideoLoaded();
    return () => video.removeEventListener("canplaythrough", onCanPlay);
  }, [handleVideoLoaded]);

  // ── Scripts loaded ──
  useEffect(() => {
    if (scriptsLoaded >= 2) {
      if (navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === "function") {
        initHandTracking();
      } else {
        initFallback();
      }
    }
  }, [scriptsLoaded, initHandTracking, initFallback]);

  return (
    <>
      {/* MediaPipe CDN Scripts */}
      <Script
        src="https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js"
        strategy="afterInteractive"
        onLoad={() => setScriptsLoaded((n) => n + 1)}
      />
      <Script
        src="https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js"
        strategy="afterInteractive"
        onLoad={() => setScriptsLoaded((n) => n + 1)}
      />

      <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background Gradients */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "linear-gradient(135deg, #0a0a0a 0%, #1a0a2e 50%, #0a0a0a 100%)",
          }}
        />
        <div
          ref={bgBloomRef}
          className="absolute inset-0 z-0"
          style={{
            background: "linear-gradient(135deg, #1a1020 0%, #2e1a4e 30%, #1a2040 60%, #0a0a0a 100%)",
            opacity: 0,
          }}
        />

        {/* Loading Overlay */}
        <div
          className={`absolute inset-0 z-[10] flex flex-col items-center justify-center transition-opacity duration-700 ${
            videoLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{
            background: "linear-gradient(135deg, #0a0a0a 0%, #1a0a2e 100%)",
          }}
        >
          <div className="w-12 h-12 border-[3px] border-white/10 border-t-purple-400/80 rounded-full animate-spin" />
          <p className="mt-5 text-sm text-white/50 tracking-widest">LOADING</p>
        </div>

        {/* Video */}
        <div className="absolute inset-0 z-[1] flex items-center justify-center">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            muted
            playsInline
            preload="auto"
            onLoadedData={handleVideoLoaded}
          >
            <source src="/flower-bloom.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Video Overlay for text readability */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.4) 100%), linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.5) 100%)",
          }}
        />

        {/* Bloom glow */}
        <div
          ref={bloomRef}
          className="absolute inset-0 z-[3] pointer-events-none"
          style={{
            background: "radial-gradient(circle at center, rgba(255,200,255,0.15) 0%, transparent 60%)",
            opacity: 0,
          }}
        />

        {/* Particle Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 z-[4] pointer-events-none" />

        {/* Content */}
        <div className="relative z-[5] text-center pointer-events-none flex flex-col items-center">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-4"
            style={{
              textShadow:
                "0 0 40px rgba(180,120,255,0.5), 0 0 80px rgba(180,120,255,0.2), 0 2px 10px rgba(0,0,0,0.5)",
            }}
          >
            당신의 손끝에서
            <br />
            피어나는 경험
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/70 animate-pulse">
            손을 펼쳐 꽃을 피워보세요 🌸
          </p>
        </div>

        {/* Webcam (hidden - used for hand tracking only) */}
        <video
          ref={webcamRef}
          autoPlay
          playsInline
          muted
          className="absolute w-0 h-0 opacity-0 pointer-events-none"
        />

        {/* Status Indicator */}
        <div className="absolute top-20 right-4 z-[8] flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full text-xs text-white/60">
          <div
            className={`w-2 h-2 rounded-full transition-colors ${
              statusActive
                ? "bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]"
                : statusFallback
                  ? "bg-yellow-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]"
                  : "bg-gray-500"
            }`}
          />
          <span>{statusText}</span>
        </div>

        {/* Fallback info (mobile) */}
        {usingFallbackRef.current && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[8] px-6 py-3 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white/60 md:hidden">
            위아래로 스와이프하여 제어하세요
          </div>
        )}

        {/* Progress Bar */}
        <div
          ref={progressRef}
          className="absolute bottom-0 left-0 h-[3px] z-[8]"
          style={{
            width: "0%",
            background: "linear-gradient(90deg, #b478ff, #ff78b4)",
            boxShadow: "0 0 10px rgba(180,120,255,0.5)",
          }}
        />
      </section>
    </>
  );
}
