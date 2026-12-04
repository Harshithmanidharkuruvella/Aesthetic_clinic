import { useEffect, useRef, useState } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Watery liquid displacement (4.4s initial reveal -> stops cleanly) + reference-matched scroll zoom-out anchored on 50% seam
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;
  uniform sampler2D u_texture;
  uniform vec2 u_resolution;
  uniform vec2 u_imageResolution;
  uniform float u_time;
  uniform float u_amplitude;
  uniform float u_scrollT;
  uniform float u_isDesktop;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  vec2 computeHeroUv(vec2 uv, vec2 res, vec2 imgRes, float scrollT, float isDesktop) {
    float screenAspect = res.x / max(res.y, 1.0);
    float imgAspect = imgRes.x / max(imgRes.y, 1.0);

    // Base cover scale preserving true aspect ratio (1.0x = 100vh full fit)
    vec2 baseScale = vec2(1.0);
    if (screenAspect > imgAspect) {
      baseScale.y = imgAspect / screenAspect;
    } else {
      baseScale.x = screenAspect / imgAspect;
    }

    // Matches ss.art4web.co:
    //   scrollT = 0 -> tight macro close-up anchored with nose on 50% vertical seam
    //   scrollT = 1 -> zooms smoothly out across page scroll to 100vh fit at bottom
    float zoomStart = isDesktop > 0.5 ? 0.68 : 1.0;
    float zoomEnd = 1.0;
    float zoom = mix(zoomStart, zoomEnd, scrollT);

    vec2 scale = baseScale * zoom;

    // Anchor nose midline on the 50% vertical center seam (x = 0.50) throughout scroll
    float screenFocusX = 0.50;
    float screenFocusY = isDesktop > 0.5 ? mix(0.46, 0.50, scrollT) : 0.50;

    float imgFocusX = 0.50;
    float imgFocusY = isDesktop > 0.5 ? mix(0.42, 0.50, scrollT) : 0.50;

    vec2 imgOrigin = vec2(imgFocusX, imgFocusY) - vec2(screenFocusX, screenFocusY) * scale;
    imgOrigin = clamp(imgOrigin, vec2(0.002), max(vec2(0.002), vec2(0.998) - scale));

    return imgOrigin + uv * scale;
  }

  void main() {
    vec2 uv = computeHeroUv(v_uv, u_resolution, u_imageResolution, u_scrollT, u_isDesktop);

    if (u_amplitude <= 0.0001) {
      gl_FragColor = texture2D(u_texture, clamp(uv, 0.001, 0.999));
      return;
    }

    vec2 flowA = vec2(u_time * 0.24, -u_time * 0.16);
    vec2 flowB = vec2(-u_time * 0.19, u_time * 0.21);

    float n1 = fbm(v_uv * 3.4 + flowA);
    float n2 = fbm(v_uv * 4.8 + flowB + vec2(n1 * 1.1));

    float distCenter = length(v_uv - vec2(0.50, 0.42));
    float wave = sin(distCenter * 15.0 - u_time * 3.6) * exp(-distCenter * 1.4);

    float mobileBoost = u_isDesktop > 0.5 ? 1.0 : 1.65;
    vec2 displacement = vec2(
      (n1 - 0.5) * 1.5 + wave * 0.45,
      (n2 - 0.5) * 1.5 + cos(distCenter * 12.0 - u_time * 3.1) * 0.4 * exp(-distCenter * 1.5)
    ) * (u_amplitude * mobileBoost);

    vec2 sampleUv = clamp(uv + displacement, 0.001, 0.999);
    gl_FragColor = texture2D(u_texture, sampleUv);
  }
`;

export default function WateryPortraitCanvas({
  src = '/images/hero-portrait.jpg',
  revealActive = false,
}) {
  const canvasRef = useRef(null);
  const [imageReady, setImageReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const revealStartRef = useRef(null);
  const settledRef = useRef(false);

  useEffect(() => {
    if (revealActive && revealStartRef.current === null) {
      revealStartRef.current = performance.now();
    }
  }, [revealActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglFailed(true);
      return;
    }
    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uTexture = gl.getUniformLocation(program, 'u_texture');
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uImageResolution = gl.getUniformLocation(program, 'u_imageResolution');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uAmplitude = gl.getUniformLocation(program, 'u_amplitude');
    const uScrollT = gl.getUniformLocation(program, 'u_scrollT');
    const uIsDesktop = gl.getUniformLocation(program, 'u_isDesktop');

    const imgSize = { w: 2048, h: 1074 };

    // Match ss.art4web.co: stays macro through the ~480px hero region, then progressively zooms out over full page scroll
    const getTargetScrollT = () => {
      const heroHold = Math.min(480, window.innerHeight * 0.52);
      const footerEl = document.getElementById('footer-slap');
      const footerReserve = footerEl ? footerEl.offsetHeight : 0;
      const maxScroll = Math.max(
        heroHold + 400,
        document.documentElement.scrollHeight - window.innerHeight - footerReserve
      );
      if (window.scrollY <= heroHold) return 0;
      const raw = Math.min(1, (window.scrollY - heroHold) / (maxScroll - heroHold));
      return raw;
    };

    let currentScrollT = getTargetScrollT();
    let targetScrollT = currentScrollT;
    let animId = null;
    const startTime = performance.now();

    const drawFrame = (timeSec, amplitude, scrollT) => {
      const isDesktop = window.innerWidth >= 1024 ? 1.0 : 0.0;
      gl.uniform1i(uTexture, 0);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uImageResolution, imgSize.w, imgSize.h);
      gl.uniform1f(uTime, timeSec);
      gl.uniform1f(uAmplitude, amplitude);
      gl.uniform1f(uScrollT, scrollT);
      gl.uniform1f(uIsDesktop, isDesktop);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (now) => {
      const elapsed = (now - startTime) * 0.001;
      let amplitude = 0.055;

      // Extra +2s watery reveal duration (4.4s total), then settles permanently to 0
      if (revealStartRef.current !== null) {
        const sinceReveal = Math.max(0, (now - revealStartRef.current) * 0.001);
        const duration = 4.4;
        const progress = Math.min(1, sinceReveal / duration);
        const eased = 1 - Math.pow(1 - progress, 2.4);
        amplitude = 0.055 * (1 - eased);
        if (progress >= 1) {
          amplitude = 0;
          settledRef.current = true;
        }
      }

      currentScrollT += (targetScrollT - currentScrollT) * 0.14;
      const scrollSettled = Math.abs(targetScrollT - currentScrollT) < 0.0008;
      if (scrollSettled) {
        currentScrollT = targetScrollT;
      }

      drawFrame(elapsed, amplitude, currentScrollT);

      if (settledRef.current && scrollSettled) {
        animId = null;
        return;
      }

      animId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (animId === null) {
        animId = requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      targetScrollT = getTargetScrollT();
      ensureLoop();
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      targetScrollT = getTargetScrollT();
      if (settledRef.current) {
        drawFrame(0, 0, currentScrollT);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const img = new Image();
    img.src = src;
    img.onload = () => {
      imgSize.w = img.naturalWidth || 2048;
      imgSize.h = img.naturalHeight || 1074;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      setImageReady(true);
      if (settledRef.current) {
        drawFrame(0, 0, currentScrollT);
      } else {
        ensureLoop();
      }
    };

    ensureLoop();

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [src]);

  return (
    <div className="fixed inset-x-0 top-[64px] z-0 h-[52svh] w-full pointer-events-none bg-[#d4b7a9] lg:top-0 lg:h-[100dvh]">
      <img
        src={src}
        alt="Aesthera Clinic Editorial Portrait"
        className={`h-full w-full object-cover object-center transition-opacity duration-500 ${
          !webglFailed && imageReady ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {!webglFailed && (
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
            imageReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      <div
        className="hidden lg:block absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(66,48,37,0.44) 0%, rgba(74,55,43,0.16) 22%, rgba(78,59,46,0.0) 40%)',
        }}
      />
      {/* Smooth bottom fade into satin bronze on mobile so there is no hard cut-off seam */}
      <div
        className="lg:hidden absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, transparent 68%, rgba(92,71,56,0.85) 92%, #5c4738 100%)',
        }}
      />
    </div>
  );
}
