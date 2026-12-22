import{d as ee}from"./c-HPTGG5TU.js";import"./c-JTGFK2IF.js";import"./c-U6564GGT.js";var f=await import("three"),{CONFIG:U}=await import("./c-5SDNB5BL.js"),ge=window.__stadium,{scene:D,camera:x,renderer:R}=ge,ce=129,le=86,Z=(()=>{let r;return D.traverse(o=>{let a=o.geometry&&o.geometry.parameters;!r&&o.isMesh&&o.geometry.type==="PlaneGeometry"&&a.width===ce&&a.height===le&&(r=o)}),r})();if(!Z)throw new Error("grass-lab: pitch mesh (PlaneGeometry 129 x 86) not found");var K=Z.material,ve=K.onBeforeCompile,X=R.capabilities.getMaxAnisotropy(),L=(r,o)=>{let a=Math.sin(r*127.1+o*311.7)*43758.5453;return a-Math.floor(a)},V=(r,o)=>{let a=document.createElement("canvas");return a.width=r,a.height=o,a},de=(r,o)=>{let a=new f.CanvasTexture(r);return a.anisotropy=X,o&&(a.wrapS=a.wrapT=f.RepeatWrapping),a.needsUpdate=!0,a},T=new URLSearchParams(location.search),Q=U.grassFx||{},J=T.get("turf")||Q.pattern||"stripe",_=J==="checker",fe=T.has("wet")?+T.get("wet"):Q.wet??.5,we=(T.has("wear")?+T.get("wear"):Q.wear??1).toFixed(3),be=105/18,ye=68/12,v=256,Be=(()=>{let r=new Uint8Array(v*v*4),o=[[[3,.6],[6,.4]],[[4,.6],[8,.4]],[[10,.5],[20,.3],[40,.2]],[[8,.5],[16,.3],[32,.2]]],a=new Float64Array(v*v);for(let n=0;n<o.length;n++){a.fill(0);for(let[e,s]of o[n]){let l=n*7+e,i=e+1,m=new Float64Array(i*i);for(let d=0;d<=e;d++)for(let h=0;h<=e;h++)m[d*i+h]=L(h%e+l*13.7,d%e+l*5.1);for(let d=0;d<v;d++){let h=d/v*e,w=Math.floor(h),u=h-w,C=u*u*(3-2*u);for(let g=0;g<v;g++){let b=g/v*e,F=Math.floor(b),W=b-F,k=W*W*(3-2*W),A=w*i+F,y=m[A],I=m[A+1],O=m[A+i],B=m[A+i+1];a[d*v+g]+=s*(y+(I-y)*k+(O-y)*C+(y-I-O+B)*k*C)}}}for(let e=0;e<a.length;e++)r[e*4+n]=Math.max(0,Math.min(255,(.5+(a[e]-.5)*1.8)*255))}let t=new f.DataTexture(r,v,v,f.RGBAFormat);return t.wrapS=t.wrapT=f.RepeatWrapping,t.magFilter=f.LinearFilter,t.minFilter=f.LinearMipmapLinearFilter,t.generateMipmaps=!0,t.anisotropy=X,t.needsUpdate=!0,t})(),c=256,Me=(()=>{let r=(s,l,i,m,d,h)=>{let w=V(c,c),u=w.getContext("2d");u.fillStyle="#808080",u.fillRect(0,0,c,c),u.lineCap="round";for(let C=0;C<s;C++){let g=B=>L(C*1.37+B,h+B*3.1),b=g(1)*c,F=g(2)*c,W=(g(3)-.5)*2.4+Math.PI/2,k=l*(.5+g(4)),A=Math.round(m+(d-m)*g(5));u.strokeStyle=`rgba(${A},${A},${A},0.7)`,u.lineWidth=i;let y=k+i/2+2,I=Math.cos(W)*k,O=Math.sin(W)*k;for(let B=b>=c-y?-c:0;B<=(b<=y?c:0);B+=c)for(let N=F>=c-y?-c:0;N<=(F<=y?c:0);N+=c)u.beginPath(),u.moveTo(b+B,F+N),u.lineTo(b+B+I,F+N+O),u.stroke()}return u.getImageData(0,0,c,c).data},o=r(14e3,10,1,20,255,1),a=r(700,22,6,70,190,7),t=V(c,c),n=t.getContext("2d"),e=n.createImageData(c,c);for(let s=0;s<c*c*4;s+=4)e.data[s]=o[s],e.data[s+1]=a[s],e.data[s+2]=128,e.data[s+3]=255;return n.putImageData(e,0,0),de(t,!0)})(),ue=T.get("grass")==="cc0",z=ue||T.get("grass")==="tex",p=512,te=2;function pe(r,o){let a=r.getImageData(0,0,p,p),t=a.data,n=[0,0,0];for(let e=0;e<t.length;e+=4)for(let s=0;s<3;s++)n[s]+=t[e+s];for(let e=0;e<3;e++)n[e]=127.5/(n[e]/(p*p));for(let e=0;e<t.length;e+=4)for(let s=0;s<3;s++)t[e+s]=Math.max(0,Math.min(255,127.5+(t[e+s]*n[s]-127.5)*o));r.putImageData(a,0,0)}var G=z?(()=>{let r=V(p,p),o=r.getContext("2d");o.fillStyle="#808080",o.fillRect(0,0,p,p),o.lineCap="round";let a=2654435769,t=()=>{a=a+1831565813|0;let e=Math.imul(a^a>>>15,1|a);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},n=(e,s)=>e<s?[0,p]:e>p-s?[0,-p]:[0];for(let e=0;e<130;e++){let s=t()*p,l=t()*p,i=15+t()*45,m=t()<.5,d=m?"205,210,150":"70,95,85";for(let h of n(s,i))for(let w of n(l,i)){let u=o.createRadialGradient(s+h,l+w,0,s+h,l+w,i);u.addColorStop(0,`rgba(${d},0.32)`),u.addColorStop(1,`rgba(${d},0)`),o.fillStyle=u,o.fillRect(s+h-i,l+w-i,2*i,2*i)}}for(let e=0;e<15e3;e++){let s=t()*p,l=t()*p,i=14+t()*24,m=t()*6.2832,d=t(),h=1.4+t()*1.4,w=Math.round(70+150*d+40*(t()-.5)),u=Math.round(100+110*d+30*(t()-.5)),C=Math.round(70+60*d+40*(t()-.5)+40*(1-d));o.strokeStyle=`rgba(${w},${u},${C},0.55)`,o.lineWidth=h;for(let g of n(s,i))for(let b of n(l,i))o.beginPath(),o.moveTo(s+g,l+b),o.lineTo(s+g+Math.cos(m)*i,l+b+Math.sin(m)*i),o.stroke()}return pe(o,1.8),de(r,!0)})():null;if(ue&&G){let r=G.image,o=()=>{let t=new Image;t.onerror=()=>console.warn("grass: cc0 texture failed, kept the procedural one"),t.onload=()=>{let n=r.getContext("2d");n.drawImage(t,0,0,p,p),pe(n,1.5),G.needsUpdate=!0,window.__cc0=performance.now()},t.src="./assets/tex/grass/grass.jpg"},a=new Promise(t=>{try{new PerformanceObserver((n,e)=>{n.getEntries().some(s=>s.initiatorType==="img")&&(e.disconnect(),t())}).observe({type:"resource",buffered:!0})}catch{t()}});requestAnimationFrame(()=>requestAnimationFrame(()=>Promise.race([a,new Promise(t=>setTimeout(t,3e3))]).then(()=>(window.requestIdleCallback||setTimeout)(o))))}var Pe=(v*v+c*c+(z?p*p:0))*4*4/3/1048576,P={uCtr:{value:new f.Vector2},uBr:{value:new f.Vector4(1e4,2e4,0,1)},uBd:{value:0},uTime:{value:0},uWet:{value:fe},uN:{value:Be},uGD:{value:Me},uBl:{value:G}},he=`
  const float PW = ${be.toFixed(4)}, PZ = ${ye.toFixed(4)};
  float passSgn(vec2 p) { float i = floor(p.x / PW);${_?" i += floor(p.y / PZ);":""} return mod(i, 2.0) * 2.0 - 1.0; }   // +-1: which way this mower pass lays the grass (along z)
`,Ce=he+`uniform sampler2D uN, uGD${z?", uBl":""}; uniform vec2 uCtr; uniform vec4 uBr; uniform float uBd, uWet;
  float gWear, gWet;
  float glh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float gs(vec2 d, vec2 r) { d /= r; return exp(-dot(d, d)); }
  // worn turf 0..1: both goalmouths + penalty spots, the centre spot, a faint centre circle, the linesman's strip along the -z touchline (the dugout side); broken up by noise
  float wearAt(vec2 p) {
    vec2 q = vec2(abs(p.x), p.y);
    float w = 0.9 * gs(q - vec2(50.6, 0.0), vec2(3.6, 4.6)) + 0.5 * gs(q - vec2(46.5, 0.0), vec2(6.0, 8.5)) + 0.7 * gs(q - vec2(41.5, 0.0), vec2(1.2, 1.2))
      + 0.6 * gs(p, vec2(2.6)) + 0.2 * (1.0 - smoothstep(0.0, 1.4, abs(length(p) - 9.15))) * 0.7 + 0.2 * gs(q - vec2(36.0, 0.0), vec2(12.0, 6.0))
      + 0.55 * gs(vec2(p.y + 32.2, 0.0), vec2(1.1, 1.0)) * (1.0 - smoothstep(44.0, 53.0, abs(p.x)));
    float n = 0.6 * texture2D(uN, p / 2.9).b + 0.4 * texture2D(uN, p / 0.9 + 0.3).a;
    return ${we} * smoothstep(0.1, 0.85, w * (0.35 + 1.3 * n)); }
  float cover(vec2 p) { return uBd * (1.0 - smoothstep(uBr.x, uBr.y, length(p - uCtr))) * (1.0 - smoothstep(uBr.z, uBr.w, length(cameraPosition - vec3(p.x, 0.0, p.y)))); }
  vec3 grassA(vec2 p, vec3 Vd) {
    // mowing: alternating passes (or a checker), soft seam at the pass edge, each pass a hair different, mower wobble
    float xs = p.x + 0.05 * sin(p.y * 0.37) + 0.03 * sin(p.y * 1.3 + 2.0);
    vec2 cs = vec2(xs / PW, p.y / PZ);
    // r22b: the pass pattern is a square wave of period 2 x PW along x. Its box-filtered amplitude fades out with the pixel footprint along x (fx), gone before Nyquist (fx = PW): no moire at the far end / at grazing angles
    float fx = abs(dFdx(xs)) + abs(dFdy(xs)), mowA = 1.0 - smoothstep(0.15 * PW, 0.9 * PW, fx);
    float st = passSgn(vec2(xs, p.y)), sw = max(0.12, 0.5 * fx);
    float seam = smoothstep(0.0, sw, min(fract(cs.x), 1.0 - fract(cs.x)) * PW);
    ${_?"seam *= smoothstep(0.0, sw, min(fract(cs.y), 1.0 - fract(cs.y)) * PZ);":""}
    ${_?"float fz = abs(dFdx(p.y)) + abs(dFdy(p.y)); mowA *= 1.0 - smoothstep(0.15 * PZ, 0.9 * PZ, fz);":""}
    st *= seam * mowA;
    float jit = (glh(vec2(floor(cs.x), ${_?"floor(cs.y)":"0.0"})) - 0.5) * mowA;
    // view-dependent sheen: grass laid toward / away from the eye along z; strongest at grazing, gone straight down
    float sheen = st * Vd.z * (0.5 + 0.5 * (1.0 - Vd.y));
    vec3 col = vec3(0.017, 0.128, 0.020);
    col *= 1.0 + 0.7 * sheen + 0.06 * st + 0.10 * jit;
    col *= mix(vec3(1.0), vec3(1.07, 1.04, 0.84), max(sheen, 0.0)) * mix(vec3(1.0), vec3(0.88, 0.99, 1.07), max(-sheen, 0.0));   // laid away = lighter + yellower, toward = darker + bluer
    // micro-variation: broad patches (lush / dry), mid tufts, fine mower streaks
    vec2 rt = vec2(p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6);
    float n1 = texture2D(uN, p / 53.0).r, n2 = texture2D(uN, rt / 19.0 + 0.3).g, n3 = texture2D(uN, p / 4.7).b, n4 = texture2D(uN, vec2(p.x * 1.9, p.y * 0.12)).a, n5 = texture2D(uN, rt / 1.3).b;
    float pat = (n1 - 0.5) * 0.55 + (n2 - 0.5) * 0.45;
    col *= 1.0 + 0.45 * pat + 0.3 * (n3 - 0.5) + 0.12 * (n4 - 0.5) + 0.14 * (n5 - 0.5);
    col *= mix(vec3(1.06, 1.0, 0.84), vec3(0.90, 1.0, 1.08), clamp(pat * 1.6 + 0.5, 0.0, 1.0));
    // worn: thin dry turf, then bare soil in the cores
    float w = wearAt(p); gWear = w;
    col = mix(col, vec3(0.078, 0.078, 0.027), w * 0.6);
    col = mix(col, vec3(0.050, 0.042, 0.021), smoothstep(0.65, 1.0, w) * (0.4 + 0.6 * n3) * 0.6);
    gWet = clamp(uWet * (0.55 + 1.2 * (n2 - 0.35)), 0.0, 1.0) * (1.0 - 0.6 * w);   // damp patches, less on bare soil
    col *= 1.0 - 0.14 * gWet;
    col *= 1.0 - cover(p);   // hq blades / site shells stand here: the turf under them is the dark root gaps, so the blades do not pop on a bright base
    float dist = length(cameraPosition - vec3(p.x, 0.0, p.y)), fd = 1.0 - smoothstep(6.0, 40.0, dist);   // blade detail fades in near the camera
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    float b = 0.6 * texture2D(uGD, p).r + 0.4 * texture2D(uGD, rot * p / 2.73 + 0.31).r;   // two scales, rotated: no visible 1 m repeat
    float cl = texture2D(uGD, rot * p / 7.1 + 0.6).g;
    col *= mix(1.0, 0.4 + 1.2 * b, fd) * mix(1.0, 0.8 + 0.4 * cl, 0.4 + 0.6 * fd);
    col = mix(col, col * vec3(1.18, 1.08, 0.75), clamp((b - 0.55) * 1.6, 0.0, 1.0) * fd * 0.5);   // lighter, yellower blade tips
    ${z?`col *= mix(vec3(1.0), 4.0 * texture2D(uBl, p / ${te.toFixed(2)}).rgb * mix(vec3(0.5), texture2D(uBl, rot * p / ${(te*2.83).toFixed(2)} + 0.37).rgb, 0.7), 1.0 - smoothstep(4.0, 40.0, dist));   // r22c ?grass=tex: close-up blade texture, 0 beyond 40 m (far look untouched)`:""}
    return col; }
`,oe="col *= (0.78 + 0.4 * fine) * (0.9 + 0.2 * mid);",ae="diffuseColor.rgb = mix(col, vec3(0.72), cov);",re="#include <roughnessmap_fragment>",se="float px = max(fwidth(d), 1e-4), hw = 0.06, hwE = max(hw, 0.5 * px), cov = (1.0 - smoothstep(hwE - px * 0.5, hwE + px * 0.5, d)) * min(1.0, 0.09 / hw) * clamp(2.0 * hw / px, 0.6, 1.0);",Ae=`float hw = 0.06, px = max(fwidth(d), 1e-4), cov = 0.0;
      { vec2 dpx = dFdx(p), dpy = dFdy(p);
        if (d < hw + length(dpx) + length(dpy)) {
          float e = 0.3, a = gD(p + vec2(e, 0.0), Lh) - d, b = gD(p - vec2(e, 0.0), Lh) - d, c = gD(p + vec2(0.0, e), Lh) - d, f = gD(p - vec2(0.0, e), Lh) - d;
          vec2 n = vec2(a >= b ? a : -b, c >= f ? c : -f); n /= max(length(n), 1e-4);
          px = max(length(vec2(dot(dpx, n), dot(dpy, n))), 1e-4);
          float we = max(2.0 * hw, 0.75 * px), k = clamp(2.0 * hw / (0.75 * px), 0.0, 1.0);
          cov = max(min(d + 0.5 * px, 0.5 * we) - max(d - 0.5 * px, -0.5 * we), 0.0) / min(we, px) * (1.0 - pow(1.0 - k, 3.0)); } } `,De=`{ float g_k = cov * (1.0 - 0.4 * gWear * texture2D(uN, p / 0.8).a);
        g_k *= mix(1.0, 0.7 + 0.6 * texture2D(uGD, p).r, 1.0 - smoothstep(6.0, 40.0, length(cameraPosition - vec3(p.x, 0.0, p.y))));
        diffuseColor.rgb = mix(col, vec3(0.74, 0.74, 0.69) * (0.92 + 0.12 * texture2D(uN, p / 3.1).g), g_k); }`;function Y(r,o={}){let a=K.clone();return a.onBeforeCompile=t=>{ve(t);let n=t.fragmentShader,e=n.indexOf("float d = sdB("),s=n.indexOf(se);if(!n.includes(oe)||!n.includes(ae)||e<0||s<e||!n.includes("void main() {"))throw new Error("grass: pitch shader changed in main.js");let l="float gD(vec2 p, vec2 Lh) { vec2 q = vec2(abs(p.x), p.y); "+n.slice(e,s)+` return d; }
`;n=n.replace("void main() {",l+"void main() {").replace(se,Ae),Object.assign(t.uniforms,P,o.uniforms||{}),t.fragmentShader=Ce+(o.fHead||"")+n.replace(oe,"col = grassA(p, Vd);").replace(ae,De+(o.fTail||"")).replace(re,re+`
  roughnessFactor = mix(roughnessFactor, 0.64, gWet * (1.0 - cov));`),t.vertexShader=he+(o.vHead||"")+t.vertexShader,o.vBegin&&(t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+o.vBegin)),o.vMain&&(t.vertexShader=t.vertexShader.replace("#include <project_vertex>",o.vMain))},a.customProgramCacheKey=()=>"grassfx-"+r+J+(z?"T":""),ee(a,"turf")}var me=()=>{let r=x.position,o=Math.max(0,Math.abs(r.x)-ce/2),a=Math.max(0,Math.abs(r.z)-le/2);return Math.hypot(o,r.y,a)},ne=8,ie=.05,S=25;function Fe(){let r=[];for(let n=0;n<ne;n++){let e=new f.PlaneGeometry(2*S,2*S).rotateX(-Math.PI/2).translate(0,.003+(n+1)/ne*ie,0);r.push(e)}let o=Te(r),a=Y("B",{vHead:`varying float vL;
`,vBegin:`vL = transformed.y / ${ie.toFixed(3)};`,fHead:`varying float vL;
`,fTail:`
      { float dist = length(cameraPosition - vec3(p.x, 0.0, p.y));
        float fadeK = max(smoothstep(${(S-7).toFixed(1)}, ${S.toFixed(1)}, dist), smoothstep(0.015, 0.03, px));   // far or sub-pixel blades: drop the shell
        vec2 cs = p / 0.02, ci = floor(cs), f = fract(cs) - 0.5;
        float hb = (0.35 + 0.65 * glh(ci)) * (1.0 - fadeK) * (1.0 - 0.6 * gWear);
        vec2 lean = (vec2(glh(ci + 7.1), glh(ci + 3.3)) - 0.5) * (0.6 + 0.5 * vL);   // jittered roots + lean: no carpet grid
        if (vL > hb || length(f - lean) > (0.25 + 0.2 * glh(ci + 1.7)) * (1.0 - vL / max(hb, 1e-3))) discard;
        diffuseColor.rgb *= mix(0.6, 1.2, vL); }`}),t=new f.Mesh(o,a);return t.frustumCulled=!1,t.name="grasslab-shells",t.renderOrder=1,t.receiveShadow=!0,t.onBeforeRender=()=>{t.position.set(Math.round(x.position.x),0,Math.round(x.position.z)),t.updateMatrixWorld()},{mesh:t,vis:()=>me()<S,upd:()=>{P.uCtr.value.set(x.position.x,x.position.z),P.uBr.value.set(1e4,2e4,S-7,S),P.uBd.value=.16}}}var xe=!!window.__stadium.hq,H=xe?U.hq.blades:4e4,M=xe?U.hq.bladeTile:14,E=M/2,q=.08;function Se(){let r=new f.InstancedBufferGeometry;r.setAttribute("position",new f.Float32BufferAttribute([-1,0,0,1,0,0,0,1,0],3)),r.setAttribute("normal",new f.Float32BufferAttribute(Array(3).fill([0,1,0]).flat(),3)),r.setIndex([0,1,2]);let o=new Float32Array(H*4);for(let e=0;e<H;e++)o.set([L(e,1)*M,L(e,2)*M,L(e,3)*Math.PI*2,.55+.75*L(e,4)],e*4);r.setAttribute("aOff",new f.InstancedBufferAttribute(o,4)),r.instanceCount=H;let a=Y("C",{vHead:`attribute vec4 aOff; uniform vec2 uCtr; uniform vec4 uBr; uniform float uTime; varying float vL, vR;
`,fHead:`varying float vL, vR;
`,vMain:`
      vec2 base = uCtr + mod(aOff.xy - uCtr + ${(M/2).toFixed(1)}, ${M.toFixed(1)}) - ${(M/2).toFixed(1)};
      float s = aOff.w * (1.0 - smoothstep(uBr.x, uBr.y, length(base - uCtr))) * (1.0 - smoothstep(uBr.z, uBr.w, length(cameraPosition - vec3(base.x, 0.0, base.y))));   // shrink with the distance: no pop at the tile edge or when the camera climbs away
      float hh = position.y, c = cos(aOff.z), sn = sin(aOff.z);
      vec2 sway = (vec2(sin(uTime * 1.7 + base.x * 0.35 + base.y * 0.21), cos(uTime * 1.3 + base.y * 0.33)) * 0.35 + vec2(c, sn) * 0.4) * hh * hh;
      sway.y += passSgn(base) * 0.55 * hh * hh;   // grass lies along the mower pass: the same direction the sheen assumes
      vec3 wp = vec3(base.x + c * position.x * 0.015 + sway.x * ${q} * s, hh * ${q} * s, base.y + sn * position.x * 0.015 + sway.y * ${q} * s);
      vL = hh; vR = fract(sin(dot(aOff.xy, vec2(12.9898, 78.233))) * 43758.5453); vPW = wp.xz; transformed = wp;   // r19: worldpos / shadow coords follow the blade (mesh matrix = identity)   // per-vertex xz: fwidth(p) must not be 0 (the line AA smoothstep goes NaN = black notches)
      vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
      gl_Position = projectionMatrix * mvPosition;`,fTail:`
      if (cov > 0.02 || vR < gWear * 0.85) discard;   // no blades on the paint (white blades read as spikes); worn ground has fewer
      diffuseColor.rgb *= mix(0.75, 1.55, vL) * (0.86 + 0.28 * fract(vR * 13.7));`}),t=new f.Mesh(r,a);t.frustumCulled=!1,t.name="grasslab-blades",t.receiveShadow=!0;let n=new f.Vector3;return{mesh:t,vis:()=>me()<M*.95,upd:()=>{P.uTime.value=performance.now()/1e3,x.getWorldDirection(n);let e=n.y<-.05?x.position.y/-n.y:1e9,s=x.position.x+n.x*e,l=x.position.z+n.z*e,i=s-x.position.x,m=l-x.position.z,d=Math.hypot(i,m),h=d>E*.6?E*.6/d:1;P.uCtr.value.set(x.position.x+i*h,x.position.z+m*h),P.uBr.value.set(E*.6,E,M*.5,M*.95),P.uBd.value=.22}}}function Te(r){let o=[],a=[],t=[],n=[],e=0;for(let l of r)o.push(...l.attributes.position.array),a.push(...l.attributes.normal.array),t.push(...l.attributes.uv.array),n.push(...l.index.array.map(i=>i+e)),e+=l.attributes.position.count;let s=new f.BufferGeometry;return s.setAttribute("position",new f.Float32BufferAttribute(o,3)),s.setAttribute("normal",new f.Float32BufferAttribute(a,3)),s.setAttribute("uv",new f.Float32BufferAttribute(t,2)),s.setIndex(n),s}var We=Y("A"),$=[],j=null;function $e(r){for(let o of $)D.remove(o.mesh);$=[],Z.material=r==="current"?K:We,P.uBd.value=0,r==="B"&&$.push(Fe()),r==="C"&&$.push(Se());for(let o of $)D.add(o.mesh);return j===null&&(j=D.onBeforeRender),D.onBeforeRender=(...o)=>{for(let a of $)a.upd(),a.mesh.visible=a.vis();j.apply(D,o)},{opt:r,texMB:r==="current"?0:+Pe.toFixed(2),aniso:X,pattern:J,wet:fe}}function Le(r=20){let o=R.getContext();R.render(D,x),o.finish();let a=performance.now();for(let t=0;t<r;t++)R.render(D,x);return o.finish(),+((performance.now()-a)/r).toFixed(2)}var Re=()=>({calls:R.info.render.calls,tris:R.info.render.triangles});export{$e as apply,Le as frameMs,Re as info};
