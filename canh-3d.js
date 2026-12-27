// Cảnh 3D đầu trang: TV đỏ trên chồng lốp, màn hình phát bìa video.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const hop = document.getElementById('canh3d'), chu = document.querySelector('.chu');
const KENH_TV = [...NOI_DUNG.noiBat, ...NOI_DUNG.video.slice(0, 5)].filter(v => v.anh);
const hopVideo = document.getElementById('hop'), giam = matchMedia('(prefers-reduced-motion: reduce)');

const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
R.setPixelRatio(Math.min(devicePixelRatio, 1.75));
R.shadowMap.enabled = true;
R.shadowMap.type = THREE.PCFSoftShadowMap;
R.toneMapping = THREE.ACESFilmicToneMapping;
R.toneMappingExposure = 1.15;
hop.append(R.domElement);

const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(26, 1, .1, 100);
const pm = new THREE.PMREMGenerator(R);
S.environment = pm.fromScene(new RoomEnvironment(), .03).texture;
S.environmentIntensity = .42;

/* ---------- vật liệu ---------- */
const son = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .32, clearcoat: 1, clearcoatRoughness: .12, ...o });
const nhua = (color, roughness = .6, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...o });
const DO = son('#c00a1c'), DEN = nhua('#141315', .45), CAOSU = nhua('#19181a', .82), KIM = nhua('#d9d9dc', .22, { metalness: 1 });
const khoi = (geo, mat, x = 0, y = 0, z = 0, cha) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; cha?.add(m); return m;
};
const hopTron = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 5, r);

const G = new THREE.Group(); S.add(G);

/* ---------- lốp ---------- */
function lop(R1, r, gai) {
  const g = new THREE.Group();
  khoi(new THREE.TorusGeometry(R1, r, 28, 90), CAOSU, 0, 0, 0, g);
  const n = 46, ins = new THREE.InstancedMesh(new RoundedBoxGeometry(r * .5, r * .2, r * .62, 1, .015), CAOSU, n * 3), o = new THREE.Object3D();
  for (let i = 0; i < n; i++) for (let k = -1; k < 2; k++) {
    const a = (i + (k ? .5 : 0)) / n * Math.PI * 2, b = k * .62, q = R1 + Math.cos(b) * r * .97;
    o.position.set(Math.cos(a) * q, Math.sin(a) * q, Math.sin(b) * r * .97);
    o.rotation.set(0, 0, a + Math.PI / 2); o.rotateX(b * (gai || 1)); o.rotateY(k * .5);
    o.updateMatrix(); ins.setMatrixAt(k + 1 + i * 3, o.matrix);
  }
  ins.castShadow = true; g.add(ins);
  for (const z of [-1, 1]) khoi(new THREE.TorusGeometry(R1 - r * .35, .018, 8, 80), nhua('#3a383b', .7), 0, 0, z * r * .93, g);
  return g;
}
const lops = [0, 1].map(i => {
  const g = new THREE.Group(), l = lop(1.12, .31); l.rotation.x = Math.PI / 2; g.add(l);
  g.position.set(i ? .06 : -.05, .31 + i * .57, i ? -.03 : .04); g.rotation.y = i * 1.3; G.add(g); return g;
});

/* ---------- TV ---------- */
const TV = new THREE.Group(); TV.position.y = 1.2; G.add(TV);
const T = new THREE.Group(); T.position.y = 1.32; TV.add(T);
khoi(hopTron(3.5, 2.6, 1.5, .22), DO, 0, 0, 0, T);
khoi(hopTron(2.7, 2, 1.2, .2), DEN, 0, -.05, -1, T);
khoi(hopTron(3.2, 2.3, .16, .07), DEN, 0, 0, .74, T);
const vien = new THREE.Shape(), ro = (s, w, h, r) => {
  const x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
};
ro(vien, 2.42, 2.12, .24); vien.holes.push(ro(new THREE.Path(), 2.18, 1.88, .26));
khoi(new THREE.ExtrudeGeometry(vien, { depth: .06, bevelSize: .03, bevelThickness: .03, bevelSegments: 3 }), son('#2a282b', { roughness: .4 }), -.33, 0, .82, T);

// màn hình cong
const mhGeo = new THREE.PlaneGeometry(2.24, 1.94, 36, 32), p = mhGeo.attributes.position;
for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 1.12, y = p.getY(i) / .97; p.setZ(i, .13 * (1 - (x * x + y * y) / 2)); }
mhGeo.computeVertexNormals();
const den1 = new THREE.DataTexture(new Uint8Array([230, 230, 230, 255]), 1, 1); den1.needsUpdate = true;
const U = { a: { value: den1 }, t: { value: 0 }, nhieu: { value: 1 }, bat: { value: 0 }, troi: { value: 0 } };
const man = khoi(mhGeo, new THREE.ShaderMaterial({
  uniforms: U, toneMapped: false,
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec2 v;uniform sampler2D a;uniform float t,nhieu,bat,troi;
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  vec3 lay(vec2 u){return texture2D(a,vec2(u.x,mix(.35,0.,troi)+u.y*.65)).rgb;}
  void main(){
    vec2 c=v*2.-1.; vec2 u=(c*(1.+.045*dot(c.yx*c.yx,vec2(1.))))*.5+.5;
    float hang=floor(u.y*46.);
    float xe=(h(vec2(hang,floor(t*22.)))-.5)*nhieu*.35+step(.985,h(vec2(floor(u.y*14.),floor(t*7.))))*.025;
    vec2 q=clamp(vec2(u.x+xe,fract(u.y+nhieu*nhieu*.7)),0.,1.); float s=.0025+nhieu*.03;
    vec3 k=vec3(lay(clamp(q+vec2(s,0.),0.,1.)).r,lay(q).g,lay(clamp(q-vec2(s,0.),0.,1.)).b);
    float n=h(floor(u*vec2(230.,190.))+fract(t)*91.);
    k=mix(k,vec3(n)*vec3(.95,1.,1.1),smoothstep(.25,.95,nhieu)); k+=(n-.5)*.05;
    k*=.94+.06*sin(u.y*377.); k*=1.+.10*smoothstep(.12,0.,abs(fract(u.y+t*.13)-.5));
    k*=1.-.38*pow(length(c)*.75,3.);
    float m=smoothstep(bat+.02,bat,abs(c.y)); k=mix(vec3(0.),k+(1.-smoothstep(0.,.9,bat))*1.6,m);
    gl_FragColor=vec4(k*.95,1.);
    #include <colorspace_fragment>
  }`
}), -.33, 0, .79, T);
man.castShadow = false;
const kinh = khoi(mhGeo, new THREE.MeshPhysicalMaterial({ color: '#000', roughness: .04, transparent: true, opacity: .1, clearcoat: 1, envMapIntensity: 2.2, depthWrite: false }), -.33, 0, .797, T);
kinh.castShadow = false;

// bảng điều khiển
const nums = [.72, .2].map(y => {
  const g = new THREE.Group(); g.position.set(1.25, y, .84); g.rotation.x = Math.PI / 2; T.add(g);
  khoi(new THREE.CylinderGeometry(.21, .23, .05, 40), KIM, 0, 0, 0, g); khoi(new THREE.CylinderGeometry(.15, .17, .16, 40), DEN, 0, .09, 0, g);
  khoi(new THREE.BoxGeometry(.025, .02, .14), nhua('#fff'), 0, .175, -.06, g); return g;
});
for (let i = 0; i < 7; i++) khoi(new RoundedBoxGeometry(.46, .035, .04, 2, .012), nhua('#050505', .9), 1.25, -.22 - i * .095, .83, T);
const denDo = khoi(new THREE.SphereGeometry(.035, 16, 16), new THREE.MeshStandardMaterial({ color: '#ff2a3a', emissive: '#ff1020', emissiveIntensity: 4 }), 1.25, -.95, .84, T);
for (const x of [-1.3, 1.3]) khoi(new THREE.CylinderGeometry(.1, .08, .14, 20), DEN, x, -1.34, .4, T);

// ăng-ten
const rau = [-1, 1].map(k => {
  const g = new THREE.Group(); g.position.set(.95 + k * .06, 1.3, -.3); T.add(g);
  khoi(new THREE.CylinderGeometry(.012, .02, 1.5, 10), KIM, 0, .75, 0, g); khoi(new THREE.SphereGeometry(.045, 16, 16), KIM, 0, 1.52, 0, g);
  g.userData.z = -k * .5; g.rotation.z = g.userData.z; return g;
});
khoi(new THREE.SphereGeometry(.2, 28, 14, 0, 6.29, 0, 1.57), DEN, .95, 1.28, -.3, T);

/* ---------- mũ bảo hiểm ---------- */
const MU = new THREE.Group(); MU.position.set(-.75, 1.3, .02); T.add(MU);
const vo = new THREE.Group(); vo.position.y = .33; vo.rotation.set(.06, .45, -.05); MU.add(vo);
const cau = (r, a, b, c, d, m) => { const x = khoi(new THREE.SphereGeometry(r, 56, 36, a, b, c, d), m, 0, 0, 0, vo); x.scale.set(.93, 1, 1.1); return x; };
const trang = son('#f4f2ef', { side: THREE.DoubleSide }), PI = Math.PI;
cau(.66, 0, PI * 2, 0, PI * .43, trang);
cau(.66, PI * .82, PI * 1.36, PI * .43, PI * .25, trang);
cau(.6, 0, PI * 2, 0, PI * .66, nhua('#0b0a0b', .95, { side: THREE.DoubleSide }));
cau(.675, PI * .16, PI * .68, PI * .33, PI * .25, new THREE.MeshPhysicalMaterial({ color: '#120608', roughness: .05, metalness: .3, clearcoat: 1, envMapIntensity: 2, side: THREE.DoubleSide }));
cau(.666, PI * .44, PI * .12, 0, PI * .33, son('#c00a1c'));
cau(.666, PI * 1.44, PI * .12, 0, PI * .6, son('#c00a1c'));
for (const x of [-1, 1]) { const o = khoi(new THREE.CylinderGeometry(.09, .09, .05, 24), KIM, x * .62, .1, .06, vo); o.rotation.z = PI / 2; }

/* ---------- bánh xe dựng bên phải ---------- */
const BX = new THREE.Group(), quay = new THREE.Group(); BX.add(quay); G.add(BX);
quay.add(lop(.78, .2));
khoi(new THREE.TorusGeometry(.6, .06, 16, 70), son('#c00a1c'), 0, 0, 0, quay);
for (let i = 0; i < 5; i++) for (const k of [-.1, .1]) {
  const n = khoi(new RoundedBoxGeometry(.075, .56, .07, 2, .02), son('#c00a1c'), 0, 0, 0, quay), a = i / 5 * PI * 2 + k;
  n.position.set(Math.sin(a) * .33, Math.cos(a) * .33, 0); n.rotation.z = -a + k * 1.6;
}
const truc = khoi(new THREE.CylinderGeometry(.15, .15, .3, 32), KIM, 0, 0, 0, quay); truc.rotation.x = PI / 2;
const dia = khoi(new THREE.RingGeometry(.2, .4, 60), nhua('#b9b9bd', .3, { metalness: 1, side: THREE.DoubleSide }), 0, 0, .1, quay); dia.castShadow = false;

/* ---------- cọc tiêu bên trái ---------- */
const COC = new THREE.Group(); COC.position.set(-2.35, 0, .75); G.add(COC);
khoi(hopTron(.86, .09, .86, .04), DEN, 0, .045, 0, COC);
const cam = nhua('#e8311a', .5), nc = (y0, y1, m) => { const r = y => .33 - y * .25; khoi(new THREE.CylinderGeometry(r(y1), r(y0), y1 - y0, 40), m, 0, .09 + (y0 + y1) / 2, 0, COC); };
nc(0, .32, cam); nc(.32, .52, nhua('#f5f5f2', .4)); nc(.52, .74, cam); nc(.74, .88, nhua('#f5f5f2', .4)); nc(.88, 1.08, cam);

/* ---------- sàn, đèn, bụi ---------- */
const cv = document.createElement('canvas'); cv.width = cv.height = 256;
{ const x = cv.getContext('2d'), g = x.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, '#fff'); g.addColorStop(.45, '#999'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
const san = new THREE.Mesh(new THREE.CircleGeometry(7, 72), new THREE.MeshStandardMaterial({ color: '#241014', roughness: .5, transparent: true, alphaMap: new THREE.CanvasTexture(cv) }));
san.rotation.x = -PI / 2; san.receiveShadow = true; S.add(san);

const chinh = new THREE.SpotLight('#fff1e6', 190, 0, .5, .7); chinh.position.set(-4.5, 8.5, 7.5); chinh.target.position.set(0, 1.6, 0); chinh.castShadow = true;
chinh.shadow.mapSize.set(1024, 1024); chinh.shadow.bias = -.0004; chinh.shadow.normalBias = .02; chinh.shadow.radius = 5; S.add(chinh, chinh.target);
const vienDo = new THREE.SpotLight('#ff2036', 260, 0, .7, .8); vienDo.position.set(6, 4.5, -5); vienDo.target.position.set(0, 1.8, 0); S.add(vienDo, vienDo.target);
const vienLanh = new THREE.SpotLight('#cfe0ff', 130, 0, .7, .8); vienLanh.position.set(-6, 5, -5); vienLanh.target.position.set(0, 2, 0); S.add(vienLanh, vienLanh.target);
const sang = new THREE.PointLight('#fff', 0, 7, 1.6); sang.position.set(-.33, 0, 2); T.add(sang);

const nb = 130, bp = new Float32Array(nb * 3); for (let i = 0; i < nb; i++) { bp[i * 3] = (Math.random() - .5) * 12; bp[i * 3 + 1] = Math.random() * 6; bp[i * 3 + 2] = (Math.random() - .5) * 6; }
const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(bp, 3));
const bui = new THREE.Points(bg, new THREE.PointsMaterial({ color: '#ffb9ae', size: .028, transparent: true, opacity: .55, depthWrite: false })); S.add(bui);

/* ---------- kênh TV ---------- */
const tai = new THREE.TextureLoader(), anh = [];
const lay = i => anh[i] ??= tai.loadAsync(KENH_TV[i].anh).then(x => { x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 4; return x; });
const nutXem = document.getElementById('xemtv'), nutDoi = document.getElementById('doitv');
let kenh = 0, nhieu = 1, mocKenh = 0, dang = false;
async function doi(i) {
  if (dang) return; dang = true; mocKenh = T0(); nhieu = 1;
  kenh = (i + KENH_TV.length) % KENH_TV.length; nutXem.textContent = 'Xem: ' + KENH_TV[kenh].ten;
  try { const x = await lay(kenh); U.a.value = x; } catch { /* giữ hình cũ */ }
  lay((kenh + 1) % KENH_TV.length).catch(() => {});
  dang = false; if (giam.matches) { nhieu = 0; ve(); }
}
const xem = () => window.moVideo(KENH_TV[kenh]);
nutXem.onclick = xem; nutDoi.onclick = () => doi(kenh + 1);

/* ---------- khung hình ---------- */
let W, H, tam = 2.2;
function khop() {
  const b = hop.getBoundingClientRect(), c = chu.getBoundingClientRect(); W = b.width; H = b.height; if (!W || !H) return;
  const nut = document.querySelector('.tv').getBoundingClientRect(), san0 = nut.top - b.top - W * .012 - 12, tren = c.top - b.top + c.height * (W < 1000 ? .72 : .3);
  const s = Math.min((san0 - tren) / 5, W * .94 / 6.1), d = H / (2 * s * Math.tan(C.fov * PI / 360));
  tam = (san0 - H / 2) / s; C.aspect = W / H; C.position.set(0, tam + d * .09, d); C.lookAt(0, tam, 0); C.updateProjectionMatrix();
  R.setSize(W, H); ve();
}

/* ---------- chuột ---------- */
let mx = 0, my = 0, keo = 0, vk = 0, nam = null, daKeo = 0;
const el = R.domElement, tia = new THREE.Raycaster();
const trung = e => { const b = el.getBoundingClientRect(); tia.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), C); return tia.intersectObject(G, true)[0]?.object; };
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } });
el.addEventListener('pointerdown', e => { nam = e.clientX; daKeo = 0; el.setPointerCapture(e.pointerId); });
el.addEventListener('pointermove', e => {
  if (nam === null) { if (e.pointerType === 'mouse') el.style.cursor = trung(e) ? 'pointer' : 'grab'; return; }
  const dx = e.clientX - nam; nam = e.clientX; daKeo += Math.abs(dx); keo += dx * .008; vk = Math.max(-.05, Math.min(.05, dx * .008)); el.style.cursor = 'grabbing'; if (giam.matches) ve();
});
el.addEventListener('pointercancel', () => nam = null);
el.addEventListener('pointerup', e => {
  nam = null; el.style.cursor = 'grab'; if (daKeo > 6) return;
  const o = trung(e); if (o === man || o === kinh) xem(); else if (o) doi(kenh + 1);
});

/* ---------- chuyển động ---------- */
const kep = x => Math.min(1, Math.max(0, x));
const nay = x => { const n = 7.5625, d = 2.75; return x < 1 / d ? n * x * x : x < 2 / d ? n * (x -= 1.5 / d) * x + .75 : x < 2.5 / d ? n * (x -= 2.25 / d) * x + .9375 : n * (x -= 2.625 / d) * x + .984375; };
const em = x => 1 - Math.pow(1 - x, 3);
let goc = performance.now(), nghi = 0, gx = 0, gy = 0, truoc = 0;
const T0 = () => (performance.now() - goc) / 1000;

function dat(t, dt) {
  const roi = (bd, cao, lau = .75) => (1 - nay(kep((t - bd) / lau))) * cao;
  lops[0].position.y = .31 + roi(0, 7); lops[1].position.y = .88 + roi(.18, 7);
  TV.position.y = 1.2 + roi(.45, 7, .85);
  MU.position.y = 1.3 + roi(1.15, 5);
  MU.rotation.z = Math.sin(t * 12) * .1 * Math.exp(-Math.max(0, t - 1.6) * 3) * (t > 1.4 ? 1 : 0);
  COC.position.y = roi(.8, 6);
  const l = em(kep((t - .9) / 1.3)), x = 9 - l * 6.62; BX.position.set(x, .985, .95); BX.rotation.y = -.42 * l; quay.rotation.z = -(x - 2.38) / .98 + Math.sin(t * .6) * .03;
  U.bat.value = em(kep((t - 1.6) / .45)) * 1.6;
  // nhịp nhún 100 BPM, nhẹ
  const nh = t > 2.4 ? Math.pow(Math.max(0, Math.sin(t * PI * 100 / 60)), 6) : 0;
  T.scale.set(1 + nh * .008, 1 - nh * .014, 1); T.position.y = 1.32 - nh * .018;
  T.rotation.z = .045 + Math.sin(t * .7) * .012;
  rau.forEach((r, i) => r.rotation.z = r.userData.z + Math.sin(t * 9 + i) * (.012 + nh * .05 + nhieu * .06));
  nums[0].rotation.y += ((-kenh * .7) - nums[0].rotation.y) * Math.min(1, dt * 10);
  denDo.material.emissiveIntensity = Math.sin(t * 5) > 0 ? 5 : 1;
  if (t > 2.1 && !dang) nhieu = Math.max(0, nhieu - dt * 2.4);
  U.nhieu.value = nhieu; U.t.value = t % 60; const k = kep((t - mocKenh - 1.3) / 2); U.troi.value = k * k * (3 - 2 * k);
  sang.intensity = U.bat.value ? 7 + Math.random() * (1.2 + nhieu * 6) : 0;
  if (nam === null) { keo += vk; vk *= .93; keo *= 1 - Math.min(1, dt * .9); }
  const m = Math.min(1, dt * 4), cuon = kep(scrollY / (H || 1));
  gx += (mx * .22 - gx) * m; gy += (my * .06 - gy) * m;
  G.rotation.y = -.2 + gx + keo + Math.sin(t * .45) * .05 + cuon * .7; G.rotation.x = gy;
  for (let i = 0; i < nb; i++) { bp[i * 3 + 1] += dt * (.05 + (i % 7) * .012); if (bp[i * 3 + 1] > 6) bp[i * 3 + 1] = 0; } bg.attributes.position.needsUpdate = true;
  if (!giam.matches && t - mocKenh > 5.2 && t > 6) doi(kenh + 1);
}
function ve() {
  if (giam.matches) { if (!dang) nhieu = 0; dat(1000, 0); U.bat.value = 1.6; U.nhieu.value = nhieu; mocKenh = 1000; U.troi.value = 0; }
  R.render(S, C);
}
function chay(now) {
  if (!nghi) return; nghi = requestAnimationFrame(chay);
  const t = (now - goc) / 1000, dt = Math.min(.05, Math.max(0, t - truoc)); truoc = t;
  if (!hopVideo.open) { dat(t, dt); R.render(S, C); } // đang xem video thì nghỉ
}
let thay = true, dung = 0;
function bat() {
  const can = thay && !document.hidden && !giam.matches;
  if (can && !nghi) { if (dung) goc += performance.now() - dung; dung = 0; nghi = requestAnimationFrame(chay); }
  if (!can && nghi) { cancelAnimationFrame(nghi); nghi = 0; dung = performance.now(); }
  if (giam.matches) ve();
}
new IntersectionObserver(([e]) => { thay = e.isIntersecting; bat(); }).observe(hop);
document.addEventListener('visibilitychange', bat); giam.addEventListener('change', bat);
await Promise.race([lay(0).then(x => U.a.value = x).catch(() => {}), new Promise(r => setTimeout(r, 2500))]);
nutXem.textContent = 'Xem: ' + KENH_TV[0].ten;
document.documentElement.classList.add('co3d');
new ResizeObserver(khop).observe(hop); khop();
goc = performance.now(); mocKenh = 1.2; bat();
