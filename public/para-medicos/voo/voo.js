// O voo de drone do herói da /para-medicos (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §9.4): Hospital Sarah → HRT →
// Hospital Daher → Teatro Nacional, na linha eye4u. Os prédios-alvo são barras de tinta e chumbo sobre papel, com planos
// teal translúcidos (Albers); a cidade em volta é papel apagado; o lago é o único chão desenhado. No fim a cena some e o
// relevo do Teatro (o herói CSS, panoHeroiTeatro) sobe no lugar dele e abre até virar textura.
//
// Irmão do cena3d.js do portfólio (mesmo three.js, mesma convenção: metros, x = leste, z = sul, rumo = para onde olha,
// 0 = norte), mas sem chão em textura e sem rolagem: a câmera anda sozinha, uma vez, em ~7 s, e o motor é desligado no fim.
// Dados: voo.json, congelado pelo rizzo-os → scaffold/portfolio-b2b/voo3d.py (OSM, ODbL).
//
// Quem chama é o carregador cru do herói (components/ar/para-medicos/voo.inline.ts), só depois da 1ª pintura, só com
// WebGL, só no computador e sem movimento reduzido. Qualquer falha aqui devolve o herói CSS de hoje (a reserva).
import * as THREE from '/apresentacao/cena/three.module.min.js';

const COR = {
  papel: '#f4efe6', parede: '#efe9dd', tinta: '#16130e', chumbo: '#323c46', teal: '#0097a7',
  vizParede: '#e9e3d7', vizTeto: '#efe9df', lago: '#d9e6e1', teto: '#e4ddcf', limite: '#9aa0a3',
};
const ROTULO = { sarah: 'Hospital Sarah', hrt: 'HRT · Taguatinga', daher: 'Hospital Daher · Lago Sul', teatro: 'Teatro Nacional' };

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };

// Câmera de cada parada (rumo = para onde olha, graus; dist em m; elev em graus). Afinada a olho, quadro a quadro.
const VISTA = {
  sarah: { rumo: 20, dist: 430, elev: 11, giro: 8 },
  hrt: { rumo: 340, dist: 520, elev: 15, giro: -8 },
  daher: { rumo: 40, dist: 330, elev: 12, giro: 8 },
  teatro: { rumo: 290, dist: 380, elev: 5, giro: 5 },
};
// Linha do tempo (s): parada, voo, parada, voo, parada, voo, parada. Soma 7 s (decisão do Raphael: voo de 7 s).
const PARADA = 0.85, VOO = [1.4, 1.3, 1.05];

function anel(p) { const v = []; for (let i = 0; i < p.length; i += 2) v.push([p[i], p[i + 1]]); return v; }
function centroide(v) { let x = 0, z = 0; for (const q of v) { x += q[0]; z += q[1]; } return [x / v.length, z / v.length]; }

// Paredes + teto de uma lista de prédios numa geometria só. `s` = metros ao longo do contorno (as barras), `luz` = sombra
// fixa pela direção da parede (o sol vem do noroeste, como no relevo do motor).
function predios(lista, { comS = false } = {}) {
  const pos = [], s = [], luz = [], teto = [], idx = [];
  const sol = new THREE.Vector2(-0.7, -0.7).normalize();
  for (const b of lista) {
    let v = anel(b.p);
    if (v.length < 3) continue;
    // sentido anti-horário visto de cima (normais pra fora)
    let a2 = 0; for (let i = 0; i < v.length; i++) { const j = (i + 1) % v.length; a2 += v[i][0] * v[j][1] - v[j][0] * v[i][1]; }
    if (a2 > 0) v = v.reverse();
    const h = b.h, c = centroide(v), k = b.forma === 'tronco' ? 0.55 : 1;
    const topo = v.map((q) => [c[0] + (q[0] - c[0]) * k, c[1] + (q[1] - c[1]) * k]);
    let per = 0;
    for (let i = 0; i < v.length; i++) {
      const j = (i + 1) % v.length, A = v[i], B = v[j], At = topo[i], Bt = topo[j];
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const nx = (B[1] - A[1]) / (L || 1), nz = -(B[0] - A[0]) / (L || 1);
      const l = 0.5 + 0.5 * (nx * sol.x + nz * sol.y);
      const base = pos.length / 3;
      pos.push(A[0], 0, A[1], B[0], 0, B[1], Bt[0], h, Bt[1], At[0], h, At[1]);
      s.push(per, per + L, per + L, per);
      luz.push(l, l, l, l);
      teto.push(0, 0, 0, 0);
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      per += L;
    }
    const tri = THREE.ShapeUtils.triangulateShape(topo.map((q) => new THREE.Vector2(q[0], q[1])), []);
    const base = pos.length / 3;
    for (const q of topo) { pos.push(q[0], h, q[1]); s.push(0); luz.push(1); teto.push(1); }
    for (const t of tri) idx.push(base + t[0], base + t[2], base + t[1]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('luz', new THREE.Float32BufferAttribute(luz, 1));
  g.setAttribute('teto', new THREE.Float32BufferAttribute(teto, 1));
  if (comS) g.setAttribute('s', new THREE.Float32BufferAttribute(s, 1));
  g.setIndex(idx);
  return g;
}

const NEVOA = `uniform vec3 cPapel;uniform vec2 nevoa;varying float vD;
vec3 comNevoa(vec3 c){return mix(c,cPapel,smoothstep(nevoa.x,nevoa.y,vD));}`;
const VERT_ALVO = `attribute float s;attribute float luz;attribute float teto;varying float vS;varying float vY;varying float vL;varying float vT;varying float vD;
void main(){vS=s;vY=position.y;vL=luz;vT=teto;vec4 w=modelMatrix*vec4(position,1.);vD=distance(cameraPosition,w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`;
// As barras: colunas de ~1,3 m a cada 2,6 m, em faixas de pavimento (3,4 m) com o friso de papel entre elas (a linha dos
// pôsteres em perspectiva). A tinta é preta na face ao sol e chumbo na de sombra; o teto é chumbo chapado.
const FRAG_ALVO = `uniform vec3 cTinta;uniform vec3 cChumbo;uniform vec3 cParede;uniform vec3 cTeto;uniform float acende;varying float vS;varying float vY;varying float vL;varying float vT;
${NEVOA}
void main(){
  vec3 tinta=mix(cChumbo,cTinta,vL);
  float col=step(fract(vS/4.4),.52);
  float lin=step(fract(vY/6.8+.06),.8)*step(.8,vY);
  vec3 c=vT>.5?cTeto:mix(cParede,tinta,col*lin);
  gl_FragColor=vec4(comNevoa(mix(cParede,c,acende)),1.);
}`;
const VERT_VIZ = `attribute float luz;attribute float teto;varying float vL;varying float vT;varying float vD;varying vec2 vXZ;
void main(){vL=luz;vT=teto;vec4 w=modelMatrix*vec4(position,1.);vXZ=w.xz;vD=distance(cameraPosition,w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`;
// a cidade em volta: papel um tom abaixo, que se apaga de vez a ~400 m do alvo (o drone só "vê" o prédio que procura)
const FRAG_VIZ = `uniform vec3 cParede;uniform vec3 cTeto;uniform vec2 uAlvo;varying float vL;varying float vT;varying vec2 vXZ;
${NEVOA}
void main(){vec3 c=vT>.5?cTeto:cParede*(.95+.05*vL);c=mix(c,cPapel,max(smoothstep(90.,420.,distance(vXZ,uAlvo)),1.-smoothstep(nevoa.x*.3,nevoa.x*.55,vD)));gl_FragColor=vec4(comNevoa(c),1.);}`;

export async function voar(heroi, { comecou, acabou } = {}) {
  const dados = await (await fetch('/para-medicos/voo/voo.json')).json();
  if (!heroi.classList.contains('pm-voo-espera')) return; // o carregador desistiu (demorou): fica o herói CSS

  const caixa = document.createElement('div');
  caixa.className = 'pm-voo';
  caixa.setAttribute('aria-hidden', 'true');
  const rot = document.createElement('p');
  rot.className = 'pm-voo-rotulo';
  caixa.appendChild(rot);
  heroi.prepend(caixa);

  // as cores saem como foram escritas (hex do site): sem gestão de cor, o shader e o fundo falam a mesma língua (no
  // cena3d, o papel do shader saía mais escuro que o fundo pelo mesmo motivo)
  THREE.ColorManagement.enabled = false;
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  R.outputColorSpace = THREE.LinearSRGBColorSpace;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  R.setPixelRatio(dpr);
  caixa.prepend(R.domElement);

  const uni = {
    cPapel: { value: new THREE.Color(COR.papel) }, nevoa: { value: new THREE.Vector2(800, 3000) },
    cTinta: { value: new THREE.Color(COR.tinta) }, cChumbo: { value: new THREE.Color(COR.chumbo) },
    cParede: { value: new THREE.Color(COR.parede) },
  };
  const cena = new THREE.Scene();
  cena.background = new THREE.Color(COR.papel);

  // o lago: o único chão desenhado (Brasília se reconhece por ele lá de cima)
  for (const p of dados.lago) {
    const v = anel(p);
    const forma = new THREE.Shape(v.map((q) => new THREE.Vector2(q[0], -q[1])));
    const g = new THREE.ShapeGeometry(forma);
    g.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { ...uni, cLago: { value: new THREE.Color(COR.lago) } },
      vertexShader: `varying float vD;void main(){vec4 w=modelMatrix*vec4(position,1.);vD=distance(cameraPosition,w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `uniform vec3 cLago;${NEVOA}void main(){gl_FragColor=vec4(mix(cLago,cPapel,.25*smoothstep(nevoa.x,nevoa.y*3.,vD)),1.);}`,
    }));
    m.position.y = -0.5;
    cena.add(m);
  }

  // os limites das RAs: traço fino que só aparece lá do alto (no meio do voo), como no mapa de papel
  const matLimite = new THREE.LineBasicMaterial({ color: COR.limite, transparent: true, opacity: 0, depthWrite: false });
  if (dados.limites && dados.limites.length) {
    const seg = [];
    for (const p of dados.limites) for (let i = 0; i < p.length; i += 2) {
      const j = (i + 2) % p.length;
      seg.push(p[i], 0.2, p[i + 1], p[j], 0.2, p[j + 1]);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
    cena.add(new THREE.LineSegments(g, matLimite));
  }

  const paradas = dados.paradas.map((P) => {
    const vz = new THREE.Mesh(predios(P.vizinhos), new THREE.ShaderMaterial({
      uniforms: { ...uni, cParede: { value: new THREE.Color(COR.vizParede) }, cTeto: { value: new THREE.Color(COR.vizTeto) }, uAlvo: { value: new THREE.Vector2(P.centro[0], P.centro[1]) } },
      vertexShader: VERT_VIZ, fragmentShader: FRAG_VIZ,
    }));
    const acende = { value: 0 };
    const alvo = new THREE.Mesh(predios(P.predios, { comS: true }), new THREE.ShaderMaterial({
      uniforms: { ...uni, acende, cTeto: { value: new THREE.Color(COR.teto) } }, vertexShader: VERT_ALVO, fragmentShader: FRAG_ALVO,
    }));
    cena.add(vz, alvo);

    // Os planos de Albers: o maior prédio-alvo ganha 3 lâminas teal translúcidas paralelas à fachada mais longa e a sombra
    // como plano no chão. Entram deslizando enquanto a câmera chega e saem quando ela parte.
    const maior = P.predios.reduce((a, b) => (b.p.length > a.p.length ? b : a));
    const v = anel(maior.p);
    let eixo = [1, 0], Lmax = 0;
    for (let i = 0; i < v.length; i++) {
      const j = (i + 1) % v.length, L = Math.hypot(v[j][0] - v[i][0], v[j][1] - v[i][1]);
      if (L > Lmax) { Lmax = L; eixo = [(v[j][0] - v[i][0]) / L, (v[j][1] - v[i][1]) / L]; }
    }
    let uMin = Infinity, uMax = -Infinity, wMin = Infinity, wMax = -Infinity;
    for (const b of P.predios) for (const q of anel(b.p)) {
      const u = q[0] * eixo[0] + q[1] * eixo[1], w = -q[0] * eixo[1] + q[1] * eixo[0];
      uMin = Math.min(uMin, u); uMax = Math.max(uMax, u); wMin = Math.min(wMin, w); wMax = Math.max(wMax, w);
    }
    const largura = uMax - uMin, fundo = wMax - wMin, H = P.altura;
    const planos = new THREE.Group();
    const matPlano = new THREE.MeshBasicMaterial({ color: COR.teal, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    const lam = [
      { w: 0.62, h: 1.25, u: -0.12, d: -0.18 },
      { w: 0.48, h: 0.9, u: 0.22, d: 0.32 },
      { w: 0.36, h: 1.5, u: 0.05, d: 0.62 },
    ];
    for (const l of lam) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(largura * l.w, H * l.h), matPlano);
      m.userData = l;
      planos.add(m);
    }
    const sombra = new THREE.Mesh(new THREE.PlaneGeometry(largura * 0.9, fundo * 0.9 + H * 0.8), matPlano);
    sombra.rotation.x = -Math.PI / 2;
    sombra.userData = { chao: true };
    planos.add(sombra);
    planos.rotation.y = -Math.atan2(eixo[1], eixo[0]);
    const meioU = (uMin + uMax) / 2, meioW = (wMin + wMax) / 2;
    planos.position.set(meioU * eixo[0] - meioW * eixo[1], 0, meioU * eixo[1] + meioW * eixo[0]);
    cena.add(planos);
    const raio = Math.max(largura, fundo);
    return { P, acende, planos, matPlano, fundo, H, raio, vista: VISTA[P.id] || { rumo: 0, dist: 300, elev: 24, giro: 0 } };
  });

  // linha do tempo
  const marcos = [];
  let t = 0;
  paradas.forEach((p, i) => {
    marcos.push({ tipo: 'parada', i, de: t, ate: t + PARADA }); t += PARADA;
    if (i < VOO.length) { marcos.push({ tipo: 'voo', i, de: t, ate: t + VOO[i] }); t += VOO[i]; }
  });
  const TOTAL = t;

  const cam = new THREE.PerspectiveCamera(38, 1, 2, 2e5);
  const camVista = (p, giro) => {
    const v = p.vista, c = p.P.centro;
    return { x: c[0], y: p.H * 0.42, z: c[1], dist: v.dist, elev: v.elev, rumo: v.rumo + giro };
  };
  const angLerp = (a, b, e) => { let d = ((b - a + 540) % 360) - 180; return a + d * e; };

  function estado(tt) {
    const m = marcos.find((k) => tt < k.ate) || marcos[marcos.length - 1];
    const u = clamp((tt - m.de) / (m.ate - m.de));
    if (m.tipo === 'parada') {
      const p = paradas[m.i];
      // a 1ª parada começa mais alta e desce (o drone chegando); as outras seguram com um giro lento
      const g = camVista(p, p.vista.giro * u);
      if (m.i === 0) { const e = suave(u * 1.15); g.dist *= lerp(2.4, 1, e); g.elev = lerp(48, g.elev, e); }
      return { ...g, ativa: m.i, peso: 1 };
    }
    const a = paradas[m.i], b = paradas[m.i + 1];
    const A = camVista(a, a.vista.giro), B = camVista(b, 0);
    const e = suave(u);
    const D = Math.hypot(B.x - A.x, B.z - A.z);
    const alto = Math.sin(Math.PI * e);
    const dist = Math.exp(lerp(Math.log(A.dist), Math.log(B.dist), e)) + D * 0.62 * Math.pow(alto, 1.3);
    return {
      x: lerp(A.x, B.x, e), y: lerp(A.y, B.y, e), z: lerp(A.z, B.z, e), dist,
      elev: lerp(A.elev, B.elev, e) + 34 * alto, rumo: angLerp(A.rumo, B.rumo, e),
      ativa: u < 0.5 ? m.i : m.i + 1, peso: Math.abs(u - 0.5) * 2 > 0.4 ? (Math.abs(u - 0.5) * 2 - 0.4) / 0.6 : 0,
    };
  }

  let W = 0, H = 0;
  function medir() {
    const r = caixa.getBoundingClientRect();
    if (r.width === W && r.height === H) return;
    W = r.width; H = r.height;
    R.setSize(W, H, false);
    cam.aspect = W / H;
    // o assunto sai de baixo da montagem: no computador, o centro da cena vai pro meio da coluna do texto
    cam.setViewOffset(W, H, W * 0.18, -H * 0.28, W, H);
    cam.updateProjectionMatrix();
  }

  const proj = new THREE.Vector3();
  function quadro(tt) {
    medir();
    const s = estado(tt);
    const re = THREE.MathUtils.degToRad(s.rumo), el = THREE.MathUtils.degToRad(s.elev);
    const dx = Math.sin(re), dz = -Math.cos(re);
    cam.position.set(s.x - dx * s.dist * Math.cos(el), s.y + s.dist * Math.sin(el), s.z - dz * s.dist * Math.cos(el));
    cam.lookAt(s.x, s.y, s.z);
    cam.updateMatrixWorld();
    uni.nevoa.value.set(s.dist * 1.4, s.dist * 5.5);
    matLimite.opacity = 0.4 * clamp((s.dist - 1500) / 3000);
    paradas.forEach((p, i) => {
      const k = i === s.ativa ? s.peso : 0;
      p.acende.value = Math.max(0.35, k); // longe, o alvo ainda se distingue da cidade (o drone sabe pra onde vai)
      p.matPlano.opacity = 0.2 * k;
      for (const m of p.planos.children) {
        if (m.userData.chao) { m.position.set(0, 0.3, p.fundo * 0.15 + p.H * 0.4); continue; }
        const l = m.userData;
        // deslizam rente à fachada: entram de lado e param no lugar
        m.position.set(p.raio * (l.u + 0.5 * (1 - k)), p.H * l.h / 2, p.fundo * (0.5 + l.d));
      }
    });
    // o rótulo vai no pé do prédio, à direita dele (o texto do herói fica em cima, a montagem à direita): o canto da base
    // mais à direita na tela, medido a cada quadro
    const a = paradas[s.ativa];
    let rx = -Infinity, ry = -Infinity;
    for (const b of a.P.predios) for (let i = 0; i < b.p.length; i += 2) {
      proj.set(b.p[i], 0, b.p[i + 1]).project(cam);
      rx = Math.max(rx, (proj.x + 1) / 2 * W);
      ry = Math.max(ry, (1 - proj.y) / 2 * H);
    }
    rot.textContent = ROTULO[a.P.id] || a.P.nome;
    rot.style.transform = `translate(${(rx + 16).toFixed(1)}px, ${Math.min(ry, H - 12).toFixed(1)}px) translate(0, -100%)`;
    rot.style.opacity = s.peso > 0.6 ? String(clamp((s.peso - 0.6) / 0.3)) : '0';
    R.render(cena, cam);
  }

  // prova em quadros (?voo=<segundos>): congela o voo naquele instante, sem passagem (só pra conferir a composição)
  const congela = new URLSearchParams(location.search).get('voo');
  if (congela !== null) { heroi.classList.add('pm-voo-on'); quadro(Number(congela) || 0); return; }
  quadro(0);
  heroi.classList.add('pm-voo-on');
  if (comecou) comecou();
  const t0 = performance.now();
  let anterior = t0;
  await new Promise((fim) => {
    function passo(agora) {
      const tt = (agora - t0) / 1000;
      // degrada sozinho, como o cena3d: quadro lento baixa a resolução
      if (agora - anterior > 40 && dpr > 1) { dpr = Math.max(1, dpr - 0.375); R.setPixelRatio(dpr); W = 0; }
      anterior = agora;
      quadro(Math.min(tt, TOTAL));
      if (tt < TOTAL) requestAnimationFrame(passo); else fim();
    }
    requestAnimationFrame(passo);
  });

  // a passagem: a cena some e o relevo do Teatro (o herói CSS) sobe no lugar
  heroi.classList.remove('pm-voo-espera');
  heroi.classList.add('pm-voo-fim');
  setTimeout(() => {
    caixa.remove();
    R.dispose();
    cena.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    R.forceContextLoss();
    if (acabou) acabou();
  }, 1200);
}
