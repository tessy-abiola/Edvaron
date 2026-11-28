import { useEffect, useRef, useState } from 'react'
import fallbackMark from '../assets/nexora-mark.svg'
import earthUrl from '../assets/earth-tex.webp'

// The Nexora N, taken from the logo geometry: two meridian cuts and the lavender "bridge".
const N_MASK_PATH = 'M-10.00 -10.00L210.00 -10.00L210.00 210.00L-10.00 210.00ZM70.43 -3.39L65.57 -4.61Q39.42 100.00 65.57 204.61L70.43 203.39Q44.58 100.00 70.43 -3.39ZM134.43 -4.61L129.57 -3.39Q155.42 100.00 129.57 203.39L134.43 204.61Q160.58 100.00 134.43 -4.61Z'
const N_BRIDGE_PATH = 'M124.66 188.66L70.56 12.81C72.13 12.28 73.73 11.79 75.34 11.34L129.44 187.19C127.87 187.72 126.27 188.21 124.66 188.66Z'
const maskUri = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><path fill='#000' d='${N_MASK_PATH}'/></svg>`)}")`

const VERT = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`

const FRAG = `#version 300 es
precision highp float;
uniform vec2 u_res;
uniform float u_lon;
uniform float u_tilt;
uniform sampler2D u_tex;
out vec4 o;
const float PI = 3.14159265359;

float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }

void main() {
  vec2 p = gl_FragCoord.xy / u_res * 2.0 - 1.0;
  float R = 0.92;
  float r = length(p);
  float aa = 1.6 / u_res.y;
  float edge = 1.0 - smoothstep(R - aa, R + aa, r);
  if (edge <= 0.0) { o = vec4(0.0); return; }

  vec2 q = p / R;
  float zz = sqrt(max(0.0, 1.0 - dot(q, q)));
  vec3 n = vec3(q, zz);                               // view-space normal
  float ct = cos(u_tilt), st = sin(u_tilt);
  vec3 w = vec3(n.x, n.y * ct + n.z * st, -n.y * st + n.z * ct); // globe-space normal (north tilted toward viewer)

  float lon = atan(w.x, w.z) + u_lon;
  float lat = asin(clamp(w.y, -1.0, 1.0));
  vec2 uv = vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI);
  vec3 t = texture(u_tex, uv).rgb;
  float landM = smoothstep(0.40, 0.62, t.r);
  float shelf = t.g * (1.0 - landM);

  vec3 sp = vec3(cos(lat) * sin(lon), sin(lat), cos(lat) * cos(lon));
  float terrain = fbm(sp * 5.5);
  float detail  = fbm(sp * 22.0);

  vec3 L = normalize(vec3(-0.55, 0.42, 0.72));
  float ndl = dot(n, L);
  float lit = smoothstep(-0.30, 0.80, ndl);

  vec3 oceanDark = vec3(0.100, 0.050, 0.300);
  vec3 oceanLit  = vec3(0.150, 0.075, 0.440);
  vec3 shallowC  = vec3(0.290, 0.165, 0.680);
  vec3 landLow   = vec3(0.330, 0.170, 0.760);
  vec3 landHigh  = vec3(0.600, 0.470, 0.960);
  vec3 polarC    = vec3(0.880, 0.850, 1.000);

  vec3 ocean = mix(oceanDark, oceanLit, lit);
  ocean = mix(ocean, shallowC * (0.45 + 0.55 * lit), smoothstep(0.05, 0.9, shelf) * 0.75);

  float relief = clamp(terrain * 1.1 + (detail - 0.5) * 0.45, 0.0, 1.0);
  vec3 land = mix(landLow, landHigh, smoothstep(0.30, 0.85, relief) * 0.78 + 0.12 * lit);
  float polar = smoothstep(0.93, 1.30, abs(lat) / (PI / 2.0) * 1.35);
  land = mix(land, polarC, polar * 0.85);
  land *= 0.30 + 0.70 * lit;

  vec3 col = mix(ocean, land, landM);


  // atmosphere: thin, inside the limb only
  float fres = pow(1.0 - n.z, 2.6);
  col += vec3(0.50, 0.38, 0.95) * fres * 0.42 * (0.35 + 0.65 * lit);

  // faint graticule, echoing the logo's meridians
  float lonD = degrees(lon), latD = degrees(lat);
  float gx = abs(fract(lonD / 30.0 + 0.5) - 0.5) * 30.0;
  float gy = abs(fract(latD / 30.0 + 0.5) - 0.5) * 30.0;
  float wx = min(fwidth(lonD), 1.2) * 0.9, wy = fwidth(latD) * 0.9;
  float grid = max(1.0 - smoothstep(0.0, wx, gx), 1.0 - smoothstep(0.0, wy, gy));
  col = mix(col, vec3(0.78, 0.70, 1.0), grid * 0.075 * (0.4 + 0.6 * lit));

  o = vec4(col * edge, edge);
}`

function startGL(canvas, img, { animate, onFrame }) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' })
  if (!gl) return null
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s }
  const prog = gl.createProgram()
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog))
  gl.useProgram(prog)
  const tex = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  const u = (n) => gl.getUniformLocation(prog, n)
  gl.uniform1i(u('u_tex'), 0)
  gl.uniform1f(u('u_tilt'), 0.36)
  const START_LON = (12 * Math.PI) / 180 // Africa and Europe face the viewer first
  const SPEED = (3.4 * Math.PI) / 180    // radians per second: one turn in ~106 s

  let raf = 0, running = false, t0 = 0, last = 0, elapsed = 0
  const draw = (lonOffset) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.max(2, Math.round(canvas.clientWidth * dpr)), h = Math.max(2, Math.round(canvas.clientHeight * dpr))
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    gl.viewport(0, 0, w, h)
    gl.uniform2f(u('u_res'), w, h)
    gl.uniform1f(u('u_lon'), START_LON - lonOffset) // surface travels west to east, like the real Earth
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  const loop = (now) => {
    if (!running) return
    raf = requestAnimationFrame(loop)
    if (now - last < 33) return // ~30 fps is plenty for a slow turn and saves battery
    elapsed += (now - (last || now)) / 1000; last = now
    draw(elapsed * SPEED)
  }
  const api = {
    start() { if (!animate || running) return; running = true; last = 0; raf = requestAnimationFrame(loop) },
    stop() { running = false; cancelAnimationFrame(raf) },
    redraw() { draw(elapsed * SPEED) },
    destroy() { api.stop(); gl.getExtension('WEBGL_lose_context')?.loseContext() },
  }
  draw(0); onFrame?.()
  return api
}

export default function Globe({ className = '' }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const [ok, setOk] = useState(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current, wrap = wrapRef.current
    if (!canvas) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let gl = null, cancelled = false, io, ro
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      if (cancelled) return
      try {
        gl = startGL(canvas, img, { animate: !reduce, onFrame: () => setReady(true) })
        if (!gl) { setOk(false); return }
      } catch { setOk(false); return }
      // only animate while visible and the tab is active
      let visible = true
      const sync = () => (visible && !document.hidden ? gl.start() : gl.stop())
      io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync() }, { rootMargin: '80px' })
      io.observe(wrap)
      document.addEventListener('visibilitychange', sync)
      ro = new ResizeObserver(() => gl.redraw()); ro.observe(canvas)
      sync()
      gl._sync = sync
    }
    img.onerror = () => !cancelled && setOk(false)
    img.src = earthUrl
    return () => {
      cancelled = true; io?.disconnect(); ro?.disconnect()
      if (gl) { document.removeEventListener('visibilitychange', gl._sync); gl.destroy() }
    }
  }, [])

  if (!ok) return <img src={fallbackMark} alt="" width="200" height="200" className={className} />

  return (
    <div ref={wrapRef} className={className}>
      <div className="relative aspect-square w-full">
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full transition-opacity duration-700"
          style={{ opacity: ready ? 1 : 0, WebkitMaskImage: maskUri, maskImage: maskUri, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }} />
        <svg aria-hidden="true" viewBox="0 0 200 200" className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700" style={{ opacity: ready ? 1 : 0 }}>
          <path d={N_BRIDGE_PATH} fill="#E2D8FF" fillOpacity="0.72" />
        </svg>
      </div>
    </div>
  )
}
