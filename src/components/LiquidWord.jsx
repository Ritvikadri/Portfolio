import { useEffect, useRef } from "react";

// Big word drawn in WebGL. A liquid trail follows the cursor and reveals the second word.
const N = 36;
const FRAG = `precision mediump float;
uniform sampler2D A,B; uniform vec3 pts[${N}]; uniform vec2 r; uniform float t;
void main(){
  vec2 uv=gl_FragCoord.xy/r, p=gl_FragCoord.xy/r.y;
  vec2 wob=vec2(sin(p.y*9.+t*1.7)+sin(p.x*5.-t),cos(p.x*8.-t*1.3)+cos(p.y*6.+t))*.022;
  float f=0.;
  for(int i=0;i<${N};i++){ vec2 d=p+wob-pts[i].xy/r.y; float R=pts[i].z; f+=R*R*R*R/pow(dot(d,d)+.004,2.); }
  float k=smoothstep(.85,1.05,f);
  float rim=smoothstep(.55,.95,f)*(1.-smoothstep(.95,1.7,f));
  vec4 a=texture2D(A,uv+wob*rim*.6), b=texture2D(B,uv-wob*rim*.6);
  float sweep=smoothstep(.1,0.,abs(uv.x+uv.y*.15-fract(t*.09)*2.4+.6));
  a.rgb+=sweep*.4*a.a; b.rgb+=sweep*.3*b.a;
  vec4 o=mix(a,b,k);
  vec3 edge=mix(vec3(0.,.55,1.),vec3(.85,.97,1.),smoothstep(.75,1.05,f));
  o+=vec4(edge,1.)*rim*(.2+.55*max(a.a,b.a));
  gl_FragColor=o;
}`;

export default function LiquidWord({ text, hidden }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, gl = cv.getContext("webgl", { premultipliedAlpha: true });
    if (!gl) return undefined;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const u = n => gl.getUniformLocation(pr, n);
    const uT = u("t"), uR = u("r"), uP = u("pts[0]");
    gl.uniform1i(u("A"), 0); gl.uniform1i(u("B"), 1);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const tex = [0, 1].map(() => {
      const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(n => gl.texParameteri(gl.TEXTURE_2D, n, gl.CLAMP_TO_EDGE));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      return tx;
    });
    let W = 0, H = 0, raf = 0, dead = false, mouse = null, hx = 0, hy = 0, power = 0, prev = 0;
    const pts = new Float32Array(N * 3);
    const word = (i, str, stops) => {
      const c = document.createElement("canvas"); c.width = W; c.height = H;
      const g = c.getContext("2d"), h = H * 0.72, top = H * 0.14;
      g.font = `400 ${h * 1.12}px Anton, sans-serif`;
      const grad = g.createLinearGradient(0, top, 0, top + h);
      stops.forEach(([p, col]) => grad.addColorStop(p, col));
      g.fillStyle = grad; g.scale(W / g.measureText(str).width, 1); g.fillText(str, 0, top + h * 1.02);
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    };
    const build = () => {
      const k = Math.min(devicePixelRatio, 1.5);
      W = cv.width = Math.round(cv.clientWidth * k); H = cv.height = Math.round(cv.clientHeight * k);
      gl.viewport(0, 0, W, H); gl.uniform2f(uR, W, H);
      word(0, text, [[0, "#22d3ff"], [0.4, "#0a6cff"], [0.75, "#0b2f86"], [1, "rgba(4,16,60,0.1)"]]);
      word(1, hidden, [[0, "#ffffff"], [0.5, "#cfeaff"], [0.8, "#5aa8ff"], [1, "rgba(40,110,220,0.2)"]]);
    };
    const draw = now => {
      const t = now / 1000, n = prev ? Math.min(30, (now - prev) / 16.7) : 1; // frames of time passed
      prev = now;
      // the liquid exists only while the cursor is on the word; otherwise it drains away
      const px = hx, py = hy;
      if (mouse) { hx += (mouse[0] - hx) * 0.16; hy += (mouse[1] - hy) * 0.16; }
      power += ((mouse ? 0.34 : 0) - power) * (1 - Math.pow(mouse ? 0.9 : 0.8, n));
      pts.copyWithin(9, 0, (N - 3) * 3);
      for (let i = 0; i < 3; i++) { const f = 1 - i / 3; pts.set([px + (hx - px) * f, py + (hy - py) * f, power], i * 3); }
      for (let i = 3; i < N; i++) pts[i * 3 + 2] *= Math.pow(mouse ? 0.965 : 0.85, n);
      if (!mouse && power < 0.02) pts.fill(0);
      gl.uniform1f(uT, t); gl.uniform3fv(uP, pts);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(draw);
    };
    const move = e => {
      const r = cv.getBoundingClientRect();
      // only the letters' band counts, not the empty padding around the canvas
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top + r.height * 0.14 && e.clientY <= r.top + r.height * 0.86;
      if (!inside) { mouse = null; return; }
      const next = [(e.clientX - r.left) / r.width * W, (r.bottom - e.clientY) / r.height * H];
      if (!mouse) [hx, hy] = next;
      mouse = next;
    };
    const leave = () => { mouse = null; };
    const lift = e => { if (e.pointerType === "touch") leave(); };
    addEventListener("pointermove", move); addEventListener("scroll", leave, { passive: true });
    addEventListener("pointerup", lift);
    document.documentElement.addEventListener("pointerleave", leave);
    const ro = new ResizeObserver(() => { if (W) build(); });
    document.fonts.load("400 100px Anton").finally(() => { if (!dead) { build(); ro.observe(cv); raf = requestAnimationFrame(draw); } });
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("pointermove", move); removeEventListener("scroll", leave); removeEventListener("pointerup", lift); document.documentElement.removeEventListener("pointerleave", leave); };
  }, [text, hidden]);
  return <canvas ref={ref} className="pf-word" role="img" aria-label={text} />;
}
