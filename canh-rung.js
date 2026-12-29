// Cảnh đầu trang: TV cũ phủ rêu trong rừng, màn hình phát băng canh/tv.mp4 (10 đoạn, mỗi đoạn 5 giây).
// Đổi băng thì sửa BANG cho đúng thứ tự video trong băng.
const BANG = ['sieu-cub-gta', 'vario-do', 'kinet', 'sh-mode-xanh', 'flazz-max-den', 'sh-mode-2027', 'feliz-2027-xam', 'sh125-trang', 'zgoo-den', 'amio-s2'];
const DOAN = 5, TI_LE = 1.325;
const id = x => document.getElementById(x), hop = id('canh3d'), rung = id('rung'), nutXem = id('xemtv'), nutDoi = id('doitv'), hopVideo = id('hop');
const giam = matchMedia('(prefers-reduced-motion: reduce)'), goc = document.documentElement;
const moi = NOI_DUNG.nhom.flatMap(n => n.video), KENH_TV = BANG.map(b => moi.find(v => v.link === `video/${b}.mp4`) || NOI_DUNG.noiBat[0]);

/* ---------- vị trí các lớp, tính theo chữ PORTFOLIO ---------- */
let W, H, K = [0, 0, 1, 1], F = [0, 0, 1, 1];
function khop() {
  const b = hop.getBoundingClientRect(), c = document.querySelector('.chu').getBoundingClientRect(), n = document.querySelector('.chan').getBoundingClientRect();
  W = b.width; H = b.height; const hep = W < 700, tren = (hep ? n.bottom + 2 : c.top + c.height * .2) - b.top;
  const w = Math.max(W * (hep ? 2.15 : 1.06), (H - tren + 30) / .88 * 1920 / 1360), h = w * 1360 / 1920;
  K = [W / 2 - w * .522, tren - h * .122, w, h];
  const fw = Math.max(W * 1.1, 760), fh = fw * 1360 / 1920; F = [(W - fw) / 2, H - fh * (hep ? 1 : .9), fw, fh];
}
khop();

/* ---------- màn hình: từ vị trí trên ảnh ra vị trí trên TV ---------- */
const HM = (() => {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = [.43145, .18144, .61466, .20429, .6, .40815, .41875, .37991];
  const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / d, h = (dx1 * sy - sx * dy1) / d;
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, c = x0, e = y1 - y0 + g * y1, f = y3 - y0 + h * y3, i = y0;
  return [f - i * h, i * g - e, e * h - f * g, c * h - b, a - c * g, b * g - a * h, b * i - c * f, c * e - a * i, a * f - b * e]; // cột
})();
const tren = (u, v) => { const q = HM[2] * u + HM[5] * v + HM[8]; return [(HM[0] * u + HM[3] * v + HM[6]) / q, (HM[1] * u + HM[4] * v + HM[7]) / q]; };

const anh = u => new Promise((ok, hu) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => hu(new Error('Không tải được ' + u)); i.src = u; });
const CT = K[2] * Math.min(devicePixelRatio, 2) > 1700 ? 'canh/ct.webp' : 'canh/ct-nho.webp';
const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });

let kenh = 0, xemKenh = () => window.moVideo(KENH_TV[kenh]);
const ghi = () => nutXem.textContent = 'Xem: ' + KENH_TV[kenh].ten;
ghi(); nutXem.onclick = () => xemKenh();

if (!gl) tinh(); else await chayGL().catch(e => { console.warn('Cảnh động không chạy, dùng ảnh tĩnh:', e); cv.remove(); tinh(); });

// Máy không có WebGL: đặt ảnh TV đứng yên
function tinh() {
  const i = new Image(); i.alt = ''; i.src = CT; hop.replaceChildren(i);
  const dat = () => { khop(); i.style.cssText = `position:absolute;max-width:none;left:${K[0]}px;top:${K[1]}px;width:${K[2]}px;height:${K[3]}px`; };
  dat(); new ResizeObserver(dat).observe(hop); nutDoi.hidden = false; nutDoi.onclick = () => { kenh = (kenh + 1) % KENH_TV.length; ghi(); };
  hop.onclick = xemKenh; goc.classList.add('coCanh');
}

async function chayGL() {
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;
  uniform sampler2D ct,tc,phu,man;uniform vec4 K,F;uniform vec2 kt,chuot,cat;uniform float dpr,t,nhieu,bat;uniform mat3 hm;uniform vec3 mau;
  float h1(float n){return fract(sin(n*127.1)*43758.5453);}
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n1(float x){float i=floor(x),f=fract(x);return mix(h1(i),h1(i+1.),f*f*(3.-2.*f));}
  vec4 lop(sampler2D s,vec2 u){vec2 k=step(vec2(0.),u)*step(u,vec2(1.));return texture2D(s,u)*k.x*k.y;}
  vec3 lay(vec2 u){u=clamp(u,0.,1.);return texture2D(man,vec2(u.x,cat.y+u.y*cat.x)).rgb;}
  vec3 hinh(vec2 s){
    vec2 c=s*2.-1.;vec2 u=(c*(1.+.05*dot(c.yx*c.yx,vec2(1.))))*.5+.5;
    float hang=floor(u.y*52.);
    float xe=(h2(vec2(hang,floor(t*22.)))-.5)*nhieu*.4+step(.992,h2(vec2(floor(u.y*14.),floor(t*7.))))*.007;
    vec2 q=vec2(u.x+xe,fract(u.y+nhieu*nhieu*.6));float d=.0022+nhieu*.03;
    vec3 k=vec3(lay(q+vec2(d,0.)).r,lay(q).g,lay(q-vec2(d,0.)).b);
    float n=h2(floor(u*vec2(240.,190.))+fract(t)*91.);
    k=mix(k,vec3(n)*vec3(.85,.95,1.05),smoothstep(.2,.95,nhieu)*.85);k+=(n-.5)*.045;
    k*=.93+.07*sin(u.y*390.);k*=1.+.12*smoothstep(.12,0.,abs(fract(u.y+t*.11)-.5));
    k*=1.-.5*pow(length(c)*.72,3.);
    float m=smoothstep(bat+.02,bat,abs(c.y));return mix(vec3(0.),k+(1.-smoothstep(0.,.9,bat))*1.4,m);
  }
  void main(){
    vec2 px=vec2(gl_FragCoord.x,kt.y*dpr-gl_FragCoord.y)/dpr;
    vec2 u=(px-K.xy-chuot*vec2(4.,2.))/K.zw;
    float gio=smoothstep(.5,.72,u.y)*smoothstep(.14,.26,abs(u.x-.52));
    vec2 v=u+gio*vec2(sin(t*1.25+u.x*21.+u.y*13.)*.0008+sin(t*2.1+u.x*55.)*.0002,sin(t*1.3+u.x*33.)*.0003);
    vec4 a=lop(ct,v);vec4 g=lop(phu,u);
    vec3 q=hm*vec3(u,1.);vec2 s=q.xy/q.z;float sang=step(.01,bat)*(.93+.07*n1(t*9.));
    if(g.r>.01){vec3 k=hinh(s);a.rgb=a.rgb*(1.-.3*g.r)+k*g.r*.92;}
    float toi=1.-smoothstep(kt.y*.68,kt.y*1.02,px.y);a.rgb*=mix(.55,1.12,toi);
    a.rgb+=pow(g.g,1.5)*mau*sang*1.15*(1.-g.r)*a.a;
    float d=length((s-.5)*vec2(1.2,1.));float quang=exp(-d*d*1.7)*.13*sang*(1.-g.r);
    vec2 w=(px-F.xy-chuot*vec2(10.,4.))/F.zw;w+=vec2(sin(t*.7+w.x*7.)*.0016,sin(t*.9+w.x*9.)*.0012)*smoothstep(1.,.6,w.y);
    vec4 b=lop(tc,w);b.rgb*=.62;
    vec3 o=a.rgb*(1.-b.a)+b.rgb;float al=a.a*(1.-b.a)+b.a;
    o+=mau*quang*(1.-b.a*.6);
    vec2 n=px-vec2(kt.x*.93,-kt.y*.12);float go=atan(n.x,n.y),xa=length(n)/max(kt.x*.8,kt.y);
    float tia=pow(n1(go*13.+t*.025)*.6+n1(go*31.-t*.02)*.4,2.6);
    o+=vec3(1.,.83,.47)*tia*smoothstep(1.25,.05,xa)*.3;
    for(int i=0;i<3;i++){float f=float(i),c=62.+f*48.;vec2 p=px/c+vec2(t*(.016+f*.005)+sin(t*.12+f)*.2,t*(.014-f*.003)+f*7.3)+chuot*(.1+f*.12);vec2 e=floor(p);float r=h2(e+f*17.);
      vec2 z=fract(p)-.5-(vec2(h2(e+3.1),h2(e+8.7))-.5)*.7;float l=smoothstep(.018+f*.008,.0,length(z))*step(.62,r);o+=vec3(1.,.88,.55)*l*(.35+.65*sin(t*(.6+r)+r*40.))*.75*smoothstep(1.5,.2,xa);}
    o+=(h2(px+fract(t)*61.)-.5)*.028*al;
    gl_FragColor=vec4(max(o,0.),al);
  }`;
  const P = gl.createProgram();
  for (const [k, m] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(k); gl.shaderSource(s, m); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(P, s); }
  gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P)); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const vt = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(vt); gl.vertexAttribPointer(vt, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(P, n), u = Object.fromEntries(['K', 'F', 'kt', 'chuot', 'cat', 'dpr', 't', 'nhieu', 'bat', 'hm', 'mau'].map(n => [n, U(n)]));
  const TEX = {}, tao = (ten, i) => { gl.activeTexture(gl.TEXTURE0 + i); const x = TEX[ten] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.uniform1i(U(ten), i); };
  const nap = (i, hinh, tron) => { gl.activeTexture(gl.TEXTURE0 + i); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!tron); const k = tron ? gl.RGBA : gl.RGB; gl.texImage2D(gl.TEXTURE_2D, 0, k, k, gl.UNSIGNED_BYTE, hinh); };
  ['ct', 'tc', 'phu', 'man'].forEach(tao);

  /* màn hình: ảnh bìa trước, có băng thì chạy băng */
  const nho = document.createElement('canvas'); nho.width = nho.height = 1; const n2 = nho.getContext('2d', { willReadFrequently: true });
  let mau = [.6, .6, .6], dich = mau, cat = [1, 0], v = null, mocKenh = 0, nhieu = 1;
  const layMau = h => { n2.drawImage(h, 0, 0, 1, 1); const d = n2.getImageData(0, 0, 1, 1).data; dich = [d[0] / 255, d[1] / 255, d[2] / 255]; };
  const bia = async i => { const h = await anh(KENH_TV[i].anh); if (v) return; nap(3, h); const s = h.width / h.height / TI_LE; cat = [s, (1 - s) / 2]; layMau(h); };
  const [ct, tc, phu] = await Promise.all([anh(CT), anh('canh/tc.webp'), anh('canh/phu.webp')]);
  nap(0, ct, true); nap(1, tc, true); nap(2, phu); await bia(0).catch(() => nap(3, phu));
  gl.uniformMatrix3fv(u.hm, false, HM); hop.replaceChildren(cv);

  if (!giam.matches) {
    const b = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'auto' });
    b.addEventListener('playing', () => { v = b; cat = [1, 0]; }, { once: true });
    chayGL.b = b; // tải trọn băng rồi mới phát để đổi kênh (tua) được ở mọi máy chủ
    fetch('canh/tv.mp4').then(r => { if (!r.ok) throw r.status; return r.blob(); }).then(x => URL.createObjectURL(new Blob([x], { type: 'video/mp4' })), () => 'canh/tv.mp4').then(x => { b.src = x; if (nghi) b.play().catch(() => {}); });
  }
  const b = chayGL.b;
  nutDoi.onclick = () => { const i = (kenh + 1) % BANG.length; if (v) v.currentTime = i * DOAN + .02; else { kenh = i; ghi(); mocKenh = t; nhieu = 1; bia(i).catch(() => {}).then(() => giam.matches && ve()); } };

  let mx = 0, my = 0, gx = 0, gy = 0, t = 0, truoc = 0, nghi = 0, khung = 0, dpr = 1;
  const co = () => { khop(); dpr = Math.min(devicePixelRatio, 1.75, Math.sqrt(2.6e6 / (W * H))); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.cssText = 'display:block;width:100%;height:100%'; gl.viewport(0, 0, cv.width, cv.height); ve(); };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = 1 - e.clientX / innerWidth * 2; my = 1 - e.clientY / innerHeight * 2; } });
  const cho = e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left - K[0]) / K[2], y = (e.clientY - r.top - K[1]) / K[3], [a, c] = tren(x, y); return a > 0 && a < 1 && c > 0 && c < 1 ? 'man' : x > .39 && x < .67 && y > .12 && y < .52 ? 'tv' : ''; };
  cv.addEventListener('pointermove', e => cv.style.cursor = cho(e) ? 'pointer' : 'default');
  cv.addEventListener('click', e => { const c = cho(e); if (c === 'man') xemKenh(); else if (c) nutDoi.click(); });

  function ve() {
    const bat = giam.matches ? 1.6 : (1 - Math.pow(1 - Math.min(1, Math.max(0, (t - .7) / .45)), 3)) * 1.6;
    gl.uniform4fv(u.K, K); gl.uniform4fv(u.F, F); gl.uniform2f(u.kt, W, H); gl.uniform2f(u.chuot, gx + Math.sin(t * .31) * .15, gy + Math.sin(t * .23) * .12); gl.uniform2fv(u.cat, cat);
    gl.uniform1f(u.dpr, dpr); gl.uniform1f(u.t, t % 600); gl.uniform1f(u.nhieu, giam.matches ? 0 : Math.min(.32, nhieu)); gl.uniform1f(u.bat, bat); gl.uniform3fv(u.mau, mau);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function chay(now) {
    if (!nghi) return; nghi = requestAnimationFrame(chay);
    const dt = Math.min(.05, Math.max(0, (now - truoc) / 1000)); truoc = now; if (hopVideo.open) return; t += dt; // đang xem video thì nghỉ
    const m = Math.min(1, dt * 3.5); gx += (mx - gx) * m; gy += (my - gy) * m;
    if (v && v.readyState > 1) {
      nap(3, v); const c = v.currentTime, i = Math.min(BANG.length - 1, Math.floor(c / DOAN)), l = c - i * DOAN;
      if (i !== kenh) { kenh = i; ghi(); } nhieu = .32 * Math.max(0, 1 - l / .26, 1 - (DOAN - l) / .1);
      if (khung++ % 8 === 0) layMau(v);
    } else { nhieu = Math.max(0, nhieu - dt * 2.4); if (t - mocKenh > 5) nutDoi.onclick(); }
    mau = mau.map((x, i) => x + (dich[i] - x) * Math.min(1, dt * 7));
    rung.style.transform = `translate(${(gx * 2).toFixed(2)}px,${(gy * 1).toFixed(2)}px) scale(1.03)`;
    ve();
  }
  let thay = true;
  const bat = () => { const can = thay && !document.hidden && !giam.matches; if (can && !nghi) { truoc = performance.now(); nghi = requestAnimationFrame(chay); b?.play().catch(() => {}); } if (!can && nghi) { cancelAnimationFrame(nghi); nghi = 0; b?.pause(); } if (giam.matches) ve(); };
  new IntersectionObserver(([e]) => { thay = e.isIntersecting; bat(); }).observe(hop);
  document.addEventListener('visibilitychange', bat); giam.addEventListener('change', bat);
  cv.addEventListener('webglcontextlost', () => { thay = false; bat(); cv.remove(); tinh(); });
  new ResizeObserver(co).observe(hop); document.fonts?.ready.then(co); co(); goc.classList.add('coCanh'); bat();
}
