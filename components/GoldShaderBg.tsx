"use client";

import React, { useEffect, useRef } from "react";

export default function GoldShaderBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    function syncSize() {
      if (!canvas) return;
      const w =
        canvas.clientWidth || canvas.parentElement?.clientWidth || 1280;
      const h =
        canvas.clientHeight || canvas.parentElement?.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(syncSize);
      resizeObserver.observe(canvas);
    }
    syncSize();

    const gl =
      (canvas.getContext("webgl") as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) {
      return () => {
        if (resizeObserver) resizeObserver.disconnect();
      };
    }

    const vsSource = `attribute vec2 a_position;
  varying vec2 v_texCoord;
  void main() {
    v_texCoord = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }`;

    const fsSource = `precision highp float;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  varying vec2 v_texCoord;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187,
                          0.366025403784439,
                         -0.577350269189626,
                          0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx);
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
          + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
  }

  void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution.xy;
      vec2 p = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);

      float t = u_time * 0.18;

      float n1 = snoise(p * 1.5 + vec2(t * 0.5, t * 0.3));
      float n2 = snoise(p * 3.0 - vec2(t * 0.4, n1 * 0.6));
      float n3 = snoise(p * 5.5 + vec2(n2 * 0.8, t * 0.2));

      float ribbon = sin((p.x * 2.0 + p.y * 1.5) + n1 * 2.2 + n2 * 1.2 + t);
      float glow = pow(max(0.0, 1.0 - abs(ribbon)), 4.0);

      float ribbon2 = sin((p.x * -1.8 + p.y * 2.2) + n2 * 1.8 + t * 0.7);
      float glow2 = pow(max(0.0, 1.0 - abs(ribbon2)), 5.0);

      vec2 particleUv = p * 8.0;
      float particleNoise = snoise(particleUv + vec2(0.0, t * 1.2));
      float particles = pow(max(0.0, particleNoise), 14.0) * 2.5;

      vec3 deepBg = vec3(0.039, 0.039, 0.043);
      vec3 darkCharcoal = vec3(0.071, 0.071, 0.082);
      vec3 champagneGold = vec3(0.875, 0.753, 0.478);
      vec3 richGold = vec3(0.788, 0.635, 0.302);
      vec3 brightGoldSpark = vec3(1.0, 0.94, 0.75);

      float dist = length(p * 0.7);
      vec3 color = mix(darkCharcoal, deepBg, smoothstep(0.2, 1.4, dist));

      color += richGold * glow * 0.45;
      color += champagneGold * glow2 * 0.35;
      color += brightGoldSpark * particles * 0.6;

      float centerGold = max(0.0, 1.0 - dist) * 0.12;
      color += champagneGold * centerGold;

      gl_FragColor = vec4(color, 1.0);
  }`;

    function compileShader(type: number, src: string) {
      if (!gl) return null;
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const vertexShader = compileShader(gl.VERTEX_SHADER, vsSource);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fsSource);
    const prog = gl.createProgram();

    if (!prog || !vertexShader || !fragmentShader) {
      return () => {
        if (resizeObserver) resizeObserver.disconnect();
      };
    }

    gl.attachShader(prog, vertexShader);
    gl.attachShader(prog, fragmentShader);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const pos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    const mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    const handleMouseMove = (event: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let rafId = 0;
    function render(t: number) {
      if (!gl || !canvas) return;
      if (typeof ResizeObserver === "undefined") syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      window.removeEventListener("mousemove", handleMouseMove);
      if (gl) {
        gl.deleteBuffer(buf);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        gl.deleteProgram(prog);
      }
    };
  }, []);

  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none z-[1] overflow-hidden"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        id="shader-canvas-ANIMATION_6"
        className="block w-full h-full absolute inset-0"
        width={1280}
        height={1144}
      />
    </div>
  );
}
