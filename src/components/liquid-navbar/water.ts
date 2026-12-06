// Waterline shader adapted from the Nimbus UI source supplied by the owner.
// Original design and shader by guglielmogiannattasio.it.
export const PAD = 14

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`
const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uDpr;uniform float uTime;uniform vec4 uPill;
uniform vec4 uBlob[6];uniform float uSy[6];uniform vec4 uRip[6];uniform vec3 uMouse;uniform float uDark;uniform float uAmb;
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float sdCap(vec2 p,vec4 B,float sy){p-=B.xy;p.y/=sy;p.x=max(abs(p.x)-B.z,0.);return(length(p)-B.w)*min(1.,sy);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float dropD(vec2 p){float d=1e4;for(int i=0;i<6;i++){if(uBlob[i].w>.5){d=smin(d,sdCap(p,uBlob[i],uSy[i]),13.);}}return d;}
float pillD(vec2 p){vec2 h=uPill.zw*.5;return sdRB(p-uPill.xy-h,h,h.y);}
float lens(float d,float w){float t=clamp(-d/w,0.,1.);return sqrt(1.-(1.-t)*(1.-t));}
float waves(vec2 p){float w=0.;
 for(int i=0;i<6;i++){vec4 R=uRip[i];if(R.w>0.){float x=length(p-R.xy)-R.z*240.;w+=R.w*exp(-R.z*1.7)*sin(x*.3)*exp(-x*x/700.);}}
 vec2 m=p-uMouse.xy;w+=uMouse.z*3.6*exp(-dot(m,m)/1000.);
 w+=uAmb*(sin(p.x*.05+uTime*1.2)*.45+sin(p.x*.13-uTime*.85+p.y*.2)*.25);return w;}
float H(vec2 p){float dp=pillD(p);return lens(dp,uPill.w*.36)*2.4+lens(dropD(p),11.)*7.5+waves(p)*smoothstep(0.,7.,-dp);}
float caus(vec2 p,float t){vec2 q=p;float c=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.1+t),cos(q.x*1.3-t*.7))*.6;c+=1./(1.+16.*abs(sin(q.x)*sin(q.y)));}return c/3.;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr;
 float dp=pillD(p);float dd=dropD(p);
 float h0=H(p);vec3 n=normalize(vec3(h0-H(p+vec2(1.,0.)),h0-H(p+vec2(0.,1.)),1.));
 vec3 V=vec3(0.,0.,1.);
 float spec=pow(max(dot(reflect(-normalize(vec3(-.45,-.8,.85)),n),V),0.),70.);
 float spec2=pow(max(dot(reflect(-normalize(vec3(.6,.75,.7)),n),V),0.),22.)*.3;
 float fres=clamp((1.-n.z)*4.,0.,1.);
 vec3 irid=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+fres*.85+p.x*.0028+uTime*.035));
 float pm=smoothstep(1.,-1.,dp);float dm=smoothstep(1.,-1.,dd)*smoothstep(1.,-2.,dp);
 float sh=smoothstep(9.,-9.,dropD(p-vec2(0.,5.)))*(1.-dm)*pm*(.11+.07*uDark);
 vec3 c=vec3(0.,.14,.36)*sh;float a=sh;
 float pa=clamp(pm*(fres*.5+spec*.9+spec2),0.,1.);
 c=mix(vec3(1.),irid,.5*fres)*pa+c*(1.-pa);a=pa+a*(1.-pa);
 float th=lens(dd,11.);
 float cs=caus((p+n.xy*th*18.)*.085,uTime*.9);
 vec3 tint=mix(vec3(.80,.95,1.),vec3(.55,.82,1.),uDark);
 float rim=dm*(1.-smoothstep(0.,8.,-dd));
 float cres=dm*smoothstep(.12,.55,dot(n.xy,normalize(vec2(.55,.85))))*smoothstep(0.,3.,-dd);
 float body=.5+.5*clamp(-n.y*3.,-1.,1.);
 float da=dm*(.26+.14*body)*(1.-.35*uDark);vec3 dc=mix(tint,vec3(1.),body*.6);
 float la=rim*.22;vec3 lc=mix(vec3(0.,.42,.78),vec3(.1,.55,.95),uDark);dc=lc*la+dc*da*(1.-la);da=la+da*(1.-la);
 la=clamp(cres*.7+smoothstep(.6,1.,cs)*.28*th*dm,0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=clamp(dm*(spec*1.2+spec2*.5),0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=dm*(1.-smoothstep(-2.,0.,dd))*.4;dc=mix(vec3(1.),irid,.35)*la+dc*(1.-la);da=la+da*(1.-la);
 c=dc+c*(1.-da);a=da+a*(1.-da);
 c*=1.-.40*uDark*dm*smoothstep(1.,8.,-dd);
 gl_FragColor=vec4(c,a);
}`

type Body = { x: number; v: number }
type Drop = { x: number; y: number; vx: number; vy: number; r: number; k: number }
type Ripple = { x: number; y: number; age: number; amp: number }

export function makeWater() {
  return {
    bodies: [{ x: 0, v: 0 }, { x: 0, v: 0 }] as [Body, Body],
    lead: 0,
    lagFrom: 0,
    scale: 1,
    scaleVelocity: 0,
    drops: [] as Drop[],
    ripples: [] as Ripple[],
    target: { x: 0, y: 0, q: 0, r: 21 },
    q: 0,
    mouse: { x: 0, y: 0, strength: 0, inside: false },
    moving: false,
    split: false,
    ready: false,
    reduce: false,
    width: 0,
    height: 0,
    time: 0,
  }
}

export type Water = ReturnType<typeof makeWater>

export function stepWater(s: Water, dt: number, now: number) {
  const { bodies, target } = s
  s.time += dt
  s.q += (target.q - s.q) * Math.min(1, dt * 12)
  if (!s.ready || s.reduce) return

  let still = true
  bodies.forEach((body, index) => {
    const leading = index === s.lead
    const lag = !leading && now < s.lagFrom ? .08 : 1
    body.v += ((leading ? 210 : 72) * (target.x - body.x) - (leading ? 25 : 13) * body.v) * dt * lag
    body.x += body.v * dt
    const edge = PAD + 3 + s.q + target.r
    const bounded = Math.min(Math.max(body.x, edge), Math.max(edge, s.width + PAD * 2 - edge))
    if (body.x !== bounded) {
      s.scaleVelocity -= Math.min(Math.abs(body.v), 900) * .0016
      body.x = bounded
      body.v *= -.25
    }
    if (Math.abs(target.x - body.x) > .4 || Math.abs(body.v) > 3) still = false
  })

  const head = bodies[s.lead]
  const tail = bodies[1 - s.lead]
  const squash = 1 - .2 * Math.min(Math.abs(head.v) / 1500, 1)
  s.scaleVelocity += (280 * (squash - s.scale) - 9 * s.scaleVelocity) * dt
  s.scale += s.scaleVelocity * dt
  if (!s.split && s.moving && Math.abs(head.x - tail.x) > 2 * s.q + 1.4 * target.r - 6) {
    s.split = true
    s.drops = [.3, .5, .72].map((position, index) => ({
      x: tail.x + (head.x - tail.x) * position,
      y: target.y + (index - 1) * 5,
      vx: (head.v + tail.v) * .45,
      vy: (index - 1) * 22,
      r: 7 - index,
      k: 75 + index * 28,
    }))
  }
  s.drops = s.drops.filter(drop => {
    drop.vx += (drop.k * (target.x - drop.x) - 9 * drop.vx) * dt
    drop.vy += (90 * (target.y - drop.y) - 7 * drop.vy) * dt
    drop.x = Math.max(PAD + 8 + drop.r, Math.min(PAD + s.width - 8 - drop.r, drop.x + drop.vx * dt))
    drop.y += drop.vy * dt
    if (Math.abs(target.x - drop.x) < target.q + target.r * .55) drop.r -= dt * 26
    return drop.r > .6
  })
  if (s.moving && still && s.drops.length === 0) {
    s.moving = false
    s.ripples.push({ x: target.x, y: target.y, age: 0, amp: s.split ? 1.2 : .7 })
  }
  s.ripples.forEach(ripple => { ripple.age += dt })
  s.ripples = s.ripples.filter(ripple => ripple.age < 2.4).slice(-6)
  s.mouse.strength += ((s.mouse.inside ? 1 : 0) - s.mouse.strength) * Math.min(1, dt * 7)
}

export function initWater(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false })
  if (!context) return null
  const gl = context
  function compile(type: number, code: string) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, code)
    gl.compileShader(shader)
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader
    gl.deleteShader(shader)
    return null
  }

  const vertex = compile(gl.VERTEX_SHADER, VERT)
  const fragment = compile(gl.FRAGMENT_SHADER, FRAG)
  const program = gl.createProgram()
  if (vertex && fragment && program) {
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
  }
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  if (!program || !gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }

  const buffer = gl.createBuffer()
  if (!buffer) {
    gl.deleteProgram(program)
    return null
  }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const location = gl.getAttribLocation(program, 'a')
  gl.enableVertexAttribArray(location)
  gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0)
  const u = Object.fromEntries([
    'uRes', 'uDpr', 'uTime', 'uPill', 'uBlob[0]', 'uSy[0]', 'uRip[0]', 'uMouse', 'uDark', 'uAmb',
  ].map(name => [name, gl.getUniformLocation(program, name)]))
  const blobs = new Float32Array(24)
  const scales = new Float32Array(6)
  const ripples = new Float32Array(24)

  return {
    draw(s: Water, dark: boolean) {
      const { target, bodies } = s
      const head = bodies[s.lead]
      const tail = bodies[1 - s.lead]
      const thin = Math.min(Math.abs(head.x - tail.x) / (2 * (s.q + target.r) || 1), 1)
      const width = s.width + PAD * 2
      const height = s.height + PAD * 2
      const dpr = canvas.width / width
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(u.uRes, width, height)
      gl.uniform1f(u.uDpr, dpr)
      gl.uniform1f(u.uTime, s.time)
      gl.uniform4f(u.uPill, PAD, PAD, s.width, s.height)
      blobs.fill(0)
      scales.fill(1)
      if (s.ready) {
        blobs.set([head.x, target.y, s.q * (1 - .25 * thin), target.r * (1 - .12 * thin),
          tail.x, target.y, s.q * (1 - .8 * thin), target.r * (1 - .5 * thin)])
        scales[0] = scales[1] = Math.max(.2, s.scale)
        s.drops.forEach((drop, index) => blobs.set([drop.x, drop.y, 0, drop.r], 8 + index * 4))
      }
      gl.uniform4fv(u['uBlob[0]'], blobs)
      gl.uniform1fv(u['uSy[0]'], scales)
      ripples.fill(0)
      s.ripples.slice(-6).forEach((ripple, index) => ripples.set([ripple.x, ripple.y, ripple.age, ripple.amp], index * 4))
      gl.uniform4fv(u['uRip[0]'], ripples)
      gl.uniform3f(u.uMouse, s.mouse.x, s.mouse.y, s.mouse.strength)
      gl.uniform1f(u.uDark, Number(dark))
      gl.uniform1f(u.uAmb, s.reduce ? 0 : 1)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}
