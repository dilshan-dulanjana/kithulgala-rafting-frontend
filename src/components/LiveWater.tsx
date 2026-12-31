"use client";
import { useEffect, useRef } from "react";
import { isStill, onStillChange, reducedMotion } from "@/lib/motion";

const VERTEX = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

/* Two copies of the water slide downstream and fade into each other. `mask` says where the water is. */
const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D photo, mask; uniform vec2 size, scale, offset; uniform float time; uniform vec3 drops[8];
out vec4 colour;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float water(vec2 uv){ return texture(mask, uv).r; }
void main(){
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 uv = (px - offset) / scale;
  vec3 still = texture(photo, uv).rgb;
  float wet = water(uv), near = smoothstep(.4, 1., uv.y);
  vec2 ripple = vec2(0.); float shine = 0.;
  for (int i = 0; i < 8; i++) {
    float age = time - drops[i].z; if (drops[i].z <= 0. || age > 2.5) continue;
    vec2 d = px - drops[i].xy; float r = length(d), front = age * size.y * .22, w = size.y * .035;
    float k = (r - front) / w, ring = sin(k * 3.) * exp(-k * k) * exp(-age * 1.6);
    ripple += (d / max(r, 1.)) * ring * .014; shine += ring;
  }
  vec2 wobble = vec2(noise(uv*vec2(14., 22.) + vec2(0., -time*1.3)), noise(uv*vec2(18., 26.) + vec2(7., -time*1.7))) - .5;
  vec2 flow = vec2((uv.x - .5) * .35, 1.) * mix(.012, .05, near) + wobble * .02 * near;
  float a = fract(time * .32), b = fract(a + .5), mixing = abs(1. - 2. * a);
  vec2 ua = uv - flow * (a - .5) + ripple, ub = uv - flow * (b - .5) + ripple;
  vec3 ca = mix(still, texture(photo, ua).rgb, water(ua)), cb = mix(still, texture(photo, ub).rgb, water(ub));
  vec3 moving = mix(ca, cb, mixing) + shine * .12;
  colour = vec4(mix(still, moving, wet), 1.);
}`;

/**
 * Finds the water in any river photo: low in the frame and grey rather than colourful. Whatever is
 * near something colourful is left out too, because people wear bright vests over dark clothes.
 */
function findWater(image: HTMLImageElement): ImageData | undefined {
  const w = 96;
  const h = Math.max(1, Math.round((w * image.naturalHeight) / image.naturalWidth));
  const small = document.createElement("canvas");
  small.width = w;
  small.height = h;
  const pen = small.getContext("2d", { willReadFrequently: true });
  if (!pen) return;
  pen.drawImage(image, 0, 0, w, h);
  const pixels = pen.getImageData(0, 0, w, h);
  const { data } = pixels;
  const vivid = Array.from({ length: w * h }, (_, i) => {
    const rgb = data.subarray(i * 4, i * 4 + 3);
    return Math.max(...rgb) - Math.min(...rgb) > 72;
  });
  const reach = 7;
  const water = vivid.map((_, i) => {
    const [x, y] = [i % w, Math.floor(i / w)];
    if (y < h * 0.45) return 0;
    let near = 0;
    for (let dy = -reach; dy <= reach; dy++)
      for (let dx = -reach; dx <= reach; dx++) {
        const [nx, ny] = [x + dx, y + dy];
        if (nx >= 0 && nx < w && ny >= 0 && ny < h && dx * dx + dy * dy <= reach * reach && vivid[ny * w + nx]) near++;
      }
    return near > 5 ? 0 : 255; // a few stray pixels are only reflections
  });
  water.forEach((v, i) => data.set([v, v, v, 255], i * 4));
  pen.putImageData(pixels, 0, 0);
  pen.filter = "blur(2px)"; // soft banks; browsers without it get slightly harder ones
  pen.drawImage(small, 0, 0);
  return pen.getImageData(0, 0, w, h);
}

type Uniform = "size" | "scale" | "offset" | "time" | "drops";

/** Draws the photo again on the graphics chip, with its river running. Without WebGL the photo simply stays. */
function start(canvas: HTMLCanvasElement, image: HTMLImageElement, touch: HTMLElement): (() => void) | undefined {
  // failIfMajorPerformanceCaveat: no graphics chip, no effect. It would only make the page slow.
  const gl = canvas.getContext("webgl2", { antialias: false, failIfMajorPerformanceCaveat: true });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "p");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const at = (name: Uniform) => gl.getUniformLocation(program, name);
  const uniform = { size: at("size"), scale: at("scale"), offset: at("offset"), time: at("time"), drops: at("drops") };

  const textures = [gl.createTexture(), gl.createTexture()];
  gl.uniform1i(gl.getUniformLocation(program, "photo"), 0);
  gl.uniform1i(gl.getUniformLocation(program, "mask"), 1);
  const upload = () => {
    // Pixels of photos on other websites may not be read.
    if (!image.naturalWidth || new URL(image.currentSrc, location.href).origin !== location.origin) return false;
    const mask = findWater(image);
    if (!mask) return false;
    [image, mask].forEach((source, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, textures[unit]);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    });
    return true;
  };
  if (!upload()) return;

  const density = Math.min(devicePixelRatio, 1.5);
  const resize = () => {
    canvas.width = Math.round(canvas.clientWidth * density);
    canvas.height = Math.round(canvas.clientHeight * density);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // The same crop as the photo's object-fit: cover and object-position.
    const k = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
    const [w, h] = [image.naturalWidth * k, image.naturalHeight * k];
    const [x, y] = getComputedStyle(image).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
    gl.uniform2f(uniform.size, canvas.width, canvas.height);
    gl.uniform2f(uniform.scale, w, h);
    gl.uniform2f(uniform.offset, (canvas.width - w) * x, (canvas.height - h) * y);
  };

  const drops = new Float32Array(24);
  let next = 0;
  let last = { x: 0, y: 0 };
  let time = 0.001;
  let previous = 0;
  let frame = 0;
  let visible = false;
  let slow = 0;
  let gaveUp = false;
  const draw = (now: number) => {
    const gap = now - previous;
    if (gap < 15) {
      frame = requestAnimationFrame(draw); // 60 frames a second is plenty, and saves battery
      return;
    }
    // A device that cannot keep up gets the plain photo instead of a slow page.
    slow = gap > 45 && gap < 1000 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 8) {
      gaveUp = true;
      canvas.style.opacity = "0";
      return;
    }
    time += Math.min(gap / 1000, 0.05);
    previous = now;
    gl.uniform1f(uniform.time, time);
    gl.uniform3fv(uniform.drops, drops);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.style.opacity = "1";
    frame = requestAnimationFrame(draw);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (visible && !gaveUp && !isStill() && !document.hidden) frame = requestAnimationFrame(draw);
  };
  const drop = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const [x, y] = [e.clientX - box.left, e.clientY - box.top];
    if (e.type === "pointermove" && Math.hypot(x - last.x, y - last.y) < 45) return;
    last = { x, y };
    drops.set([x * density, y * density, time], next * 3);
    next = (next + 1) % 8;
  };

  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  const sized = new ResizeObserver(resize);
  const stopListening = new AbortController();
  const { signal } = stopListening;
  seen.observe(canvas);
  sized.observe(canvas);
  touch.addEventListener("pointermove", drop, { signal, passive: true });
  touch.addEventListener("pointerdown", drop, { signal, passive: true });
  document.addEventListener("visibilitychange", update, { signal });
  // Turning a phone can swap the tall photo for the wide one.
  image.addEventListener("load", () => upload() && resize(), { signal });
  canvas.addEventListener("webglcontextlost", () => (canvas.style.opacity = "0"), { signal });
  const offStill = onStillChange(update);
  return () => {
    cancelAnimationFrame(frame);
    seen.disconnect();
    sized.disconnect();
    stopListening.abort();
    offStill();
  };
}

/** Place it next to the photo, inside the same positioned box. */
export function LiveWater() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const image = canvas?.parentElement?.querySelector("img");
    const area = canvas?.closest("section");
    if (!canvas || !image || !area || reducedMotion()) return;
    let stop: (() => void) | undefined;
    let gone = false;
    image.decode().then(
      () => {
        if (!gone) stop = start(canvas, image, area);
      },
      () => {}, // no photo, no water
    );
    return () => {
      gone = true;
      stop?.();
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full opacity-0" />;
}
