"use client";

import { useEffect, useRef } from "react";
import { timecode } from "@/lib/timecode";
import { useMotionPref } from "@/lib/motion-pref";

/**
 * The /motion stage: a field of dots on a dark monitor, swelling with slow domain-warped noise,
 * rippling under the pointer, with one cobalt playhead sweeping across like a render preview.
 * Plain WebGL 1 and one fragment shader (no three.js): a few KB, 30 fps, half-res on dense screens,
 * stopped when off screen, hidden, or when Motion is switched off (then one still frame).
 */

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPtr;
uniform float uPtrOn;
uniform float uHead;
uniform float uCell;

float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}

void main(){
  vec2 frag=gl_FragCoord.xy;
  vec2 id=floor(frag/uCell);
  vec2 c=(id+.5)*uCell;
  vec2 local=frag-c;
  vec2 uv=c/uRes.y;
  float t=uTime*.07;

  vec2 q=vec2(fbm(uv*1.5+vec2(t,0.)),fbm(uv*1.5+vec2(4.2,-t)));
  float n=fbm(uv*2.1+q*1.6+vec2(t*.5,-t*.35));
  float v=smoothstep(.38,.78,n);

  vec2 pd=(c-uPtr)/uRes.y;
  float d=length(pd);
  float ripple=uPtrOn*exp(-d*5.5)*(.55+.45*sin(d*46.-uTime*5.));
  v=clamp(v+ripple*.75,0.,1.);

  // keep the headline side (bottom left) quieter
  vec2 s=frag/uRes;
  float hush=mix(.38,1.,smoothstep(.05,.65,s.x+s.y*.6));

  float r=mix(.07,.42,v)*uCell;
  float dotA=1.-smoothstep(r-.9,r+.9,length(local));

  float px=uHead*uRes.x;
  float near=exp(-abs(c.x-px)/uCell*.8);
  vec3 cobalt=vec3(.145,.278,.957);
  vec3 ink=mix(vec3(.9),cobalt,near*.85);
  float b=(mix(.14,.85,v)+near*.35)*hush;

  vec3 col=vec3(.043,.043,.047)+dotA*ink*b;
  float line=1.-smoothstep(0.,1.2,abs(frag.x-px));
  col=mix(col,cobalt,line*.95);
  gl_FragColor=vec4(col,1.);
}`;

const SWEEP = 9; // seconds for the playhead to cross

export function StageCanvas({ timecodeId }: { timecodeId?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pref = useMotionPref();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return; // the CSS dot pattern behind stays as the fallback

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uPtr = u("uPtr"), uPtrOn = u("uPtrOn"), uHead = u("uHead"), uCell = u("uCell");

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const size = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uCell, Math.round((width < 640 ? 11 : 14) * dpr));
    };
    size();
    const ro = new ResizeObserver(() => {
      size();
      draw(last);
    });
    ro.observe(canvas);

    // Pointer, eased so the ripple trails the cursor
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, ton: 0 };
    const host = canvas.parentElement!;
    const move = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      ptr.tx = (e.clientX - b.left) * dpr;
      ptr.ty = (b.bottom - e.clientY) * dpr;
      if (!ptr.ton) {
        ptr.x = ptr.tx;
        ptr.y = ptr.ty;
      }
      ptr.ton = 1;
    };
    const leave = () => (ptr.ton = 0);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);

    const tc = timecodeId ? document.getElementById(timecodeId) : null;
    let lastFrame = -1;
    let last = 2.4;
    const draw = (sec: number) => {
      ptr.x += (ptr.tx - ptr.x) * 0.12;
      ptr.y += (ptr.ty - ptr.y) * 0.12;
      ptr.on += (ptr.ton - ptr.on) * 0.06;
      gl.uniform1f(uTime, sec);
      gl.uniform2f(uPtr, ptr.x, ptr.y);
      gl.uniform1f(uPtrOn, ptr.on);
      gl.uniform1f(uHead, (sec % SWEEP) / SWEEP);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const f = Math.floor(sec * 25);
      if (tc && f !== lastFrame) {
        tc.textContent = timecode(f);
        lastFrame = f;
      }
    };

    if (pref === "calm") {
      draw(last);
      return () => {
        ro.disconnect();
        host.removeEventListener("pointermove", move);
        host.removeEventListener("pointerleave", leave);
      };
    }

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    let raf = 0;
    let prev = performance.now();
    let acc = 0;
    let clock = last;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - prev) / 1000);
      prev = now;
      if (!visible || document.hidden) return;
      clock += dt;
      acc += dt;
      if (acc < 1 / 30) return; // 30 fps is plenty for a drift this slow
      acc = 0;
      last = clock;
      draw(clock);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [pref, timecodeId]);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}
