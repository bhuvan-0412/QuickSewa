"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import "./ColorBends.css";

// Utility to convert hex or string color to THREE.Color safely
function toThreeColor(col, defaultHex) {
  try {
    return new THREE.Color(col);
  } catch {
    return new THREE.Color(defaultHex);
  }
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform vec3 uColor4;
  uniform float uSpeed;
  uniform float uFrequency;
  uniform float uWarp;
  uniform float uOpacity;

  varying vec2 vUv;

  // Smooth wave distortion helper
  vec2 waveDistort(vec2 p, float t) {
    p += vec2(
      sin(p.y * uFrequency + t * uSpeed) * uWarp,
      cos(p.x * uFrequency + t * uSpeed * 0.8) * uWarp
    );
    p += vec2(
      sin(p.x * 2.5 + t * 0.5) * 0.15,
      cos(p.y * 2.5 + t * 0.5) * 0.15
    );
    return p;
  }

  void main() {
    vec2 st = vUv;
    st = waveDistort(st, uTime);

    float mix1 = sin(st.x * 3.14159 + st.y * 2.0) * 0.5 + 0.5;
    float mix2 = cos(st.y * 3.14159 - st.x * 2.0) * 0.5 + 0.5;

    vec3 colA = mix(uColor1, uColor2, mix1);
    vec3 colB = mix(uColor3, uColor4, mix2);
    vec3 finalColor = mix(colA, colB, (mix1 + mix2) * 0.5);

    // Soft radial edge fade
    float distFromCenter = distance(vUv, vec2(0.5));
    float alpha = smoothstep(0.8, 0.2, distFromCenter) * uOpacity;

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

/**
 * ColorBends — React Bits WebGL Animated Background component
 */
export default function ColorBends({
  colors = ["#16a34a", "#2563eb", "#38bdf8", "#bbf7d0"],
  speed = 0.6,
  frequency = 3.0,
  warp = 0.35,
  opacity = 0.6,
  className = "",
  style = {},
  disabled = false,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || disabled || typeof window === "undefined") return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let animationFrameId;
    let renderer;
    let scene;
    let camera;
    let material;
    let geometry;
    let mesh;

    try {
      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const rect = container.getBoundingClientRect();
      const width = rect.width || window.innerWidth;
      const height = rect.height || window.innerHeight;
      renderer.setSize(width, height);

      const color1 = toThreeColor(colors[0] || "#16a34a", "#16a34a");
      const color2 = toThreeColor(colors[1] || "#2563eb", "#2563eb");
      const color3 = toThreeColor(colors[2] || "#38bdf8", "#38bdf8");
      const color4 = toThreeColor(colors[3] || "#bbf7d0", "#bbf7d0");

      const uniforms = {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(width, height) },
        uColor1: { value: color1 },
        uColor2: { value: color2 },
        uColor3: { value: color3 },
        uColor4: { value: color4 },
        uSpeed: { value: speed },
        uFrequency: { value: frequency },
        uWarp: { value: warp },
        uOpacity: { value: opacity },
      };

      material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        transparent: true,
        depthWrite: false,
      });

      geometry = new THREE.PlaneGeometry(2, 2);
      mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const startTime = performance.now();

      const animate = (currentTime) => {
        const elapsedTime = (currentTime - startTime) * 0.001;
        material.uniforms.uTime.value = elapsedTime;
        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      };

      animationFrameId = requestAnimationFrame(animate);

      const handleResize = () => {
        if (!container || !renderer) return;
        const r = container.getBoundingClientRect();
        const w = r.width || window.innerWidth;
        const h = r.height || window.innerHeight;
        renderer.setSize(w, h);
        material.uniforms.uResolution.value.set(w, h);
      };

      window.addEventListener("resize", handleResize);

      return () => {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        window.removeEventListener("resize", handleResize);

        if (geometry) geometry.dispose();
        if (material) material.dispose();
        if (renderer) {
          renderer.dispose();
          renderer.forceContextLoss();
        }
      };
    } catch (err) {
      console.warn("ColorBends WebGL initialization fallback:", err?.message || String(err));
    }
  }, [mounted, disabled, colors, speed, frequency, warp, opacity]);

  if (!mounted || disabled) {
    return <div className={`color-bends-container ${className}`} style={style} />;
  }

  return (
    <div
      ref={containerRef}
      className={`color-bends-container ${className}`}
      style={{ "--color-bends-opacity": opacity, ...style }}
    >
      <canvas ref={canvasRef} className="color-bends-canvas" />
    </div>
  );
}
