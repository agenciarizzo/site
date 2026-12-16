// Cena 3D do portfólio B2B (tipo de lâmina `cena3d`): o relevo, as ruas e os prédios congelados pelo cena3d.py, numa câmera
// three.js que anda com a rolagem. Só desenha quando a rolagem muda (bateria do celular). Sem WebGL, com movimento reduzido e no
// impresso, quem aparece é o quadro final (final.jpg), e esta página nem é baixada.
import * as THREE from './three.module.min.js';

const lerp = (a, b, t) => a + (b - a) * t;
const liso = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function alturas(src) {
  return new Promise((ok, erro) => {
    const im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
      const g = c.getContext('2d'); g.drawImage(im, 0, 0);
      const d = g.getImageData(0, 0, im.width, im.height).data, v = new Float32Array(im.width * im.height);
      for (let i = 0; i < v.length; i++) v[i] = d[i * 4] / 255;
      ok({ w: im.width, h: im.height, v });
    };
    im.onerror = erro; im.src = src;
  });
}

const VERT = `varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FRAG = `uniform sampler2D mapa;uniform vec3 nevoa;uniform vec2 faixa;uniform float buraco;uniform float borda;uniform float opac;varying vec2 vUv;varying vec3 vW;
void main(){
  if(buraco>0.&&abs(vW.x)<buraco&&abs(vW.z)<buraco)discard;
  vec3 c=texture2D(mapa,vUv).rgb;
  float a=1.;
  if(borda>0.){float e=max(abs(vW.x),abs(vW.z));a=1.-smoothstep(borda*.78,borda,e);}
  float d=distance(cameraPosition,vW);
  gl_FragColor=vec4(mix(c,nevoa,smoothstep(faixa.x,faixa.y,d)),a*opac);
}`;

export async function montar(sec, { final = false } = {}) {
  const base = sec.getAttribute('data-cena');
  const tela = sec.querySelector('.pf-c3d-tela');
  const caixaRot = sec.querySelector('.pf-c3d-rotulos');
  const C = await (await fetch(base + 'cena.json')).json();
  const [hl, hp] = await Promise.all([alturas(base + 'relevo.png'), alturas(base + 'relevo-perto.png')]);
  const carregador = new THREE.TextureLoader();
  const [tLonge, tPerto, tRente] = await Promise.all(['chao.jpg', 'perto.jpg', 'rente.jpg'].map((f) => carregador.loadAsync(base + f)));
  // escala brasil (AR): o plano do país e os estados acesos; as outras cenas não têm C.pais e não baixam nada a mais
  const [tPais, tAceso] = C.pais ? await Promise.all(['pais.jpg', 'aceso.png'].map((f) => carregador.loadAsync(base + f))) : [];

  const R = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: final });
  const dpr = Math.min(window.devicePixelRatio || 1, matchMedia('(max-width:900px)').matches ? 1.5 : 1.75);
  R.setPixelRatio(dpr);
  R.outputColorSpace = THREE.SRGBColorSpace;
  // escala brasil: o ShaderMaterial do chão escreve a cor sem converter pra sRGB (o papel saía mais escuro que o fundo e o
  // amarelo da marca virava laranja). Lá as texturas vão cruas (NoColorSpace): a tela mostra a cor como foi pintada.
  for (const t of [tLonge, tPerto, tRente, tPais, tAceso].filter(Boolean)) { t.colorSpace = C.pais ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); }
  tela.appendChild(R.domElement);

  const papel = new THREE.Color(C.cores.papel);
  const cena = new THREE.Scene();
  cena.background = papel.clone();
  cena.fog = new THREE.Fog(papel.clone(), 1000, 5000);
  const cam = new THREE.PerspectiveCamera(42, 1, 1, 1e6);
  const EX = C.exagero, L = C.perto.L, LR = C.perto.LR;

  // altura do chão (m de cena) em (x, z): perto, se dentro do quadrado; senão, longe
  const amostra = (H, u, v) => {
    u = Math.min(H.w - 1.001, Math.max(0, u)); v = Math.min(H.h - 1.001, Math.max(0, v));
    const i = Math.floor(v), j = Math.floor(u), fu = u - j, fv = v - i, w = H.w;
    return H.v[i * w + j] * (1 - fu) * (1 - fv) + H.v[i * w + j + 1] * fu * (1 - fv) + H.v[(i + 1) * w + j] * (1 - fu) * fv + H.v[(i + 1) * w + j + 1] * fu * fv;
  };
  const G = C.longe, P = C.perto;
  const chaoLonge = (x, z) => (lerp(G.min, G.max, amostra(hl, (x - G.x0) / (G.x1 - G.x0) * (hl.w - 1), (z - G.z0) / (G.z1 - G.z0) * (hl.h - 1))) - C.h0) * EX;
  const chaoPerto = (x, z) => (lerp(P.min, P.max, amostra(hp, (x + L) / (2 * L) * (hp.w - 1), (z + L) / (2 * L) * (hp.h - 1))) - C.h0) * EX;
  const chao = (x, z) => (Math.abs(x) < L && Math.abs(z) < L ? chaoPerto(x, z) : chaoLonge(x, z));

  function malha(nx, nz, x0, z0, x1, z1, alt, tex, extra) {
    const pos = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2), idx = [];
    for (let i = 0; i < nz; i++) for (let j = 0; j < nx; j++) {
      const k = i * nx + j, x = lerp(x0, x1, j / (nx - 1)), z = lerp(z0, z1, i / (nz - 1));
      pos.set([x, alt(x, z), z], k * 3); uv.set([j / (nx - 1), 1 - i / (nz - 1)], k * 2);
      if (i < nz - 1 && j < nx - 1) idx.push(k, k + nx, k + 1, k + 1, k + nx, k + nx + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { mapa: { value: tex }, nevoa: { value: papel }, faixa: { value: new THREE.Vector2(1e5, 2e5) }, buraco: { value: extra.buraco || 0 }, borda: { value: extra.borda || 0 }, opac: { value: 1 } }, transparent: !!extra.borda, depthWrite: !extra.borda, polygonOffset: !!extra.recua, polygonOffsetFactor: -(extra.recua || 0), polygonOffsetUnits: -(extra.recua || 0) * 4 });
    const me = new THREE.Mesh(g, m); me.renderOrder = extra.ordem || 0; cena.add(me);
    return m;
  }
  const BR = C.pais;
  const mats = [
    // sem furo: as camadas de perto vencem a de longe pelo deslocamento de profundidade (furo aparecia quando o perto apaga)
    // escala brasil: a região tem a borda esmaecida (assenta no plano do país em vez de virar um quadrado colado)
    malha(G.grade[0], G.grade[1], G.x0, G.z0, G.x1, G.z1, (x, z) => chaoLonge(x, z) - 4, tLonge, BR ? { borda: BR.meio } : {}),
    malha(P.grade[0], P.grade[1], -L, -L, L, L, chaoPerto, tPerto, { borda: L, ordem: 1, recua: 2 }),
    // o chão rente da clínica (ruas a ~1 m por pixel), pro passo no nível da rua
    malha(65, 65, -LR, -LR, LR, LR, (x, z) => chaoPerto(x, z) + 0.15, tRente, { borda: LR, ordem: 2, recua: 4 }),
  ];
  // o país: plano chato, desenhado antes de tudo e sem profundidade (a 4.000 km não há relevo que se veja, e assim não briga
  // com a região); os estados acesos por cima dele, esmaecendo para dentro no último passo
  let matAceso = null;
  if (BR) {
    const cru = new THREE.Color(C.cores.papel).convertLinearToSRGB(); // o papel em valores sRGB crus, como as texturas acima
    for (const m of mats) m.uniforms.nevoa.value = cru;
    const yP = G.min - C.h0 - 50;
    // o papel em volta do país, até o horizonte (sem ele, a borda do plano do país aparecia como uma diagonal)
    const tFundo = new THREE.DataTexture(new Uint8Array([...[cru.r, cru.g, cru.b].map((v) => Math.round(v * 255)), 255]), 1, 1);
    tFundo.needsUpdate = true;
    const mF = malha(2, 2, -4e7, -4e7, 4e7, 4e7, () => yP, tFundo, { ordem: -11 });
    const mP = malha(2, 2, BR.x0, BR.z0, BR.x1, BR.z1, () => yP, tPais, { ordem: -10 });
    matAceso = malha(2, 2, BR.x0, BR.z0, BR.x1, BR.z1, () => yP, tAceso, { ordem: -9 });
    for (const m of [mF, mP, matAceso]) { m.depthTest = false; m.depthWrite = false; }
    matAceso.transparent = true;
    matAceso.fragmentShader = matAceso.fragmentShader.replace('vec3 c=texture2D(mapa,vUv).rgb;', 'vec4 t4=texture2D(mapa,vUv);vec3 c=t4.rgb;').replace('a*opac', 'a*opac*t4.a');
    matAceso.uniforms.opac.value = 0;
    mats.push(mF, mP, matAceso);
  }

  // prédios: paredes e telhado numa geometria só (os outros) e a clínica à parte, na cor da marca
  function predios(lista) {
    const pos = [];
    for (const r of lista) {
      const h = r[0], b = r[1], pts = [];
      for (let k = 2; k < r.length; k += 2) pts.push(new THREE.Vector2(r[k], r[k + 1]));
      if (THREE.ShapeUtils.isClockWise(pts)) pts.reverse();
      const n = pts.length, topo = b + h, pe = b - 3;
      for (let k = 0; k < n; k++) {
        const a = pts[k], c = pts[(k + 1) % n];
        pos.push(a.x, pe, a.y, c.x, pe, c.y, c.x, topo, c.y, a.x, pe, a.y, c.x, topo, c.y, a.x, topo, a.y);
      }
      for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(pts, [])) pos.push(pts[i].x, topo, pts[i].y, pts[k].x, topo, pts[k].y, pts[j].x, topo, pts[j].y);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    return g;
  }
  const corPredio = new THREE.Color(C.cores.claro || '#ffffff');
  const outros = new THREE.Mesh(predios(C.predios), new THREE.MeshLambertMaterial({ color: corPredio }));
  cena.add(outros);
  const clinica = new THREE.Mesh(predios([C.clinica]), new THREE.MeshLambertMaterial({ color: new THREE.Color(C.cores.acento), emissive: new THREE.Color(C.cores.acento), emissiveIntensity: 0.25 }));
  if (C.clinica.length > 2) cena.add(clinica); // cena.semPredio (AR): o endereço sem prédio no OSM fica só com o pino
  cena.add(new THREE.HemisphereLight(0xffffff, new THREE.Color(C.cores.papel).multiplyScalar(0.6), 1.6));
  const sol = new THREE.DirectionalLight(0xffffff, 1.6); sol.position.set(-0.55, 1, -0.35); cena.add(sol);

  // fitas: contornos realçados por passo (Asa Sul, DF...), largura em metros, por cima de tudo
  const fitas = C.fitas.map((f) => {
    const pos = [], w = f.largura / 2, sobe = f.largura * 0.2 + 2;
    for (const an of f.aneis) {
      const n = an.length;
      for (let k = 0; k < n; k++) {
        const a = an[k], c = an[(k + 1) % n], dx = c[0] - a[0], dz = c[1] - a[1], m = Math.hypot(dx, dz) || 1, ox = -dz / m * w, oz = dx / m * w;
        const ya = chao(a[0], a[1]) + sobe, yc = chao(c[0], c[1]) + sobe;
        pos.push(a[0] - ox, ya, a[1] - oz, c[0] - ox, yc, c[1] - oz, c[0] + ox, yc, c[1] + oz, a[0] - ox, ya, a[1] - oz, c[0] + ox, yc, c[1] + oz, a[0] + ox, ya, a[1] + oz);
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(f.cor === 'escuro' ? C.cores.escuro : C.cores.acento), transparent: true, opacity: 0, depthTest: false, side: THREE.DoubleSide, fog: false });
    const me = new THREE.Mesh(g, m); me.renderOrder = 5; cena.add(me);
    return { f, m };
  });

  // rótulos em HTML (texto nítido, fonte do site), projetados a cada quadro
  const nomeClinica = sec.getAttribute('data-clinica');
  const rots = [...C.rotulos, { texto: nomeClinica, p: [0, C.clinica[1] + C.clinica[0] + 4, 0], de: 0, ate: C.camera.length - 1, classe: 'clinica' }].map((r) => {
    const el = document.createElement('span'); el.className = 'pf-c3d-rot' + (r.classe ? ' ' + r.classe : ''); el.textContent = r.texto;
    if (r.sub) { const s = document.createElement('small'); s.textContent = r.sub; el.appendChild(s); }
    caixaRot.appendChild(el);
    return { r, el, v: new THREE.Vector3(...r.p) };
  });

  // câmera: alvo, distância (log), elevação e rumo, interpolados entre os passos com pausa em cada um
  const K = C.camera, N = K.length;
  const pose = (u) => {
    const i = Math.min(N - 2, Math.floor(u)), t = liso(0.12, 0.88, u - i), a = K[i], b = K[i + 1];
    let dr = ((b.rumo - a.rumo + 540) % 360) - 180;
    return { alvo: a.alvo.map((v, k) => lerp(v, b.alvo[k], t)), dist: Math.exp(lerp(Math.log(a.dist), Math.log(b.dist), t)), elev: lerp(a.elev, b.elev, t), rumo: a.rumo + dr * t };
  };
  const lis = [...sec.querySelectorAll('.pf-c3d-passos li')];
  let passoAtual = -1, estica = 1;
  function desenhar(u) {
    const p = pose(u);
    if (p.dist > 4000) p.dist *= estica;
    const e = p.elev * Math.PI / 180, r = p.rumo * Math.PI / 180;
    const x = p.alvo[0] - Math.cos(e) * Math.sin(r) * p.dist, z = p.alvo[2] + Math.cos(e) * Math.cos(r) * p.dist;
    const y = Math.max(p.alvo[1] + Math.sin(e) * p.dist, chao(x, z) + 3);
    cam.position.set(x, y, z); cam.near = Math.min(400, Math.max(0.5, p.dist * 0.003)); cam.far = p.dist * 10 + 30000; cam.updateProjectionMatrix();
    cam.lookAt(p.alvo[0], p.alvo[1], p.alvo[2]);
    cena.fog.near = p.dist * 1.6 + 700; cena.fog.far = p.dist * 8 + 4000;
    for (const m of mats) m.uniforms.faixa.value.set(cena.fog.near, cena.fog.far);
    // de longe, o recorte das ruas some no relevo (senão vira um quadrado colado) e os prédios saem do desenho
    mats[1].uniforms.opac.value = 1 - liso(5000, 14000, p.dist); mats[2].uniforms.opac.value = 1 - liso(600, 1800, p.dist);
    if (BR) { mats[0].uniforms.opac.value = 1 - liso(400e3, 900e3, p.dist); matAceso.uniforms.opac.value = liso(N - 1.45, N - 1.1, u); }
    outros.visible = p.dist < 16000;
    for (const { f, m } of fitas) m.opacity = 0.9 * Math.min(liso(f.de - 0.6, f.de - 0.1, u), 1 - liso(f.ate + 0.1, f.ate + 0.6, u));
    R.render(cena, cam);
    const W = tela.clientWidth, H = tela.clientHeight, q = new THREE.Vector3();
    for (const { r, el, v } of rots) {
      q.copy(v).project(cam);
      const o = Math.min(liso(r.de - 0.55, r.de - 0.15, u), 1 - liso(r.ate + 0.15, r.ate + 0.55, u));
      const fora = q.z > 1 || Math.abs(q.x) > 1.05 || Math.abs(q.y) > 1.05;
      el.style.opacity = fora ? 0 : o.toFixed(2);
      // rótulo que cruza a borda encosta dentro da tela, e nenhum passa por baixo da barra do topo (64 px) (no celular em pé, Ceilândia e Santa Maria saíam cortados na IM)
      const meia = (el._w || (el._w = el.offsetWidth)) / 2, x = Math.min(W - meia - 6, Math.max(meia + 6, (q.x + 1) / 2 * W + (r.dx || 0)));
      el.style.transform = `translate(${x.toFixed(1)}px,${Math.max(64, (1 - q.y) / 2 * H + (r.dy || 0)).toFixed(1)}px)`; // dx/dy: afasta rótulos vizinhos
    }
    const k = Math.round(u);
    if (k !== passoAtual) { passoAtual = k; sec.setAttribute('data-passo', k); lis.forEach((li, i) => { li.classList.toggle('agora', i === k); li.classList.toggle('on', i <= k); }); }
  }

  // no celular, quanto o assunto sobe na tela (o cartão fica embaixo): 0,16 por padrão; a linha do cliente muda pela variável
  // --c3d-vista-celular (IM, 16/12: só o título fica, no alto, e o assunto desce). Quem não declara não muda nada.
  const vc = parseFloat(getComputedStyle(sec).getPropertyValue('--c3d-vista-celular'));
  const vistaCelular = Number.isFinite(vc) ? vc : 0.16;
  function medir() {
    const w = tela.clientWidth, h = tela.clientHeight; R.setSize(w, h, false); cam.aspect = w / Math.max(1, h);
    estica = cam.aspect < 1 ? Math.pow(1 / cam.aspect, 0.55) : 1; // tela em pé: o quadro largo recua pra caber o mesmo chão
    // o assunto sai de baixo do cartão de texto: à direita no computador, mais alto no celular (o cartão fica embaixo)
    if (final) cam.clearViewOffset(); // o quadro final vai sem o cartão (impresso e reserva): assunto no centro
    else if (w > 900) cam.setViewOffset(w, h, -w * 0.17, 0, w, h); else cam.setViewOffset(w, h, 0, h * vistaCelular, w, h);
    cam.updateProjectionMatrix();
  }
  const alvoRol = () => { const r = sec.getBoundingClientRect(); return Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight))) * (N - 1); };
  // métrica pras provas: quadros desenhados e o tempo de cada um
  const met = (window.__c3d = { quadros: 0, ms: 0, pior: 0 });
  let atual = final ? N - 1 : alvoRol(), alvo = atual, pedido = 0;
  // degrada sozinho: se os quadros passam de ~40 ms (aparelho fraco), baixa a resolução do desenho (1,75 → 1 → 0,7)
  let ultimo = 0, lentos = 0, nivel = R.getPixelRatio();
  function vigiaRitmo(t) {
    if (ultimo && t - ultimo < 250) { lentos = t - ultimo > 40 ? lentos + 1 : Math.max(0, lentos - 1); }
    ultimo = t;
    if (lentos > 12 && nivel > 0.7) { nivel = nivel > 1 ? 1 : 0.7; R.setPixelRatio(nivel); medir(); lentos = 0; met.degradou = nivel; }
  }
  function quadro(t) {
    pedido = 0;
    vigiaRitmo(t);
    const t0 = performance.now();
    atual = Math.abs(alvo - atual) < 0.002 ? alvo : lerp(atual, alvo, 0.16);
    desenhar(atual);
    const dt = performance.now() - t0; met.quadros++; met.ms += dt; met.pior = Math.max(met.pior, dt);
    if (atual !== alvo) pedido = requestAnimationFrame(quadro);
  }
  const pedir = () => { if (!pedido) pedido = requestAnimationFrame(quadro); };
  // a lâmina viva tem (passos + 1) telas de altura: com 5 passos ou mais, o IntersectionObserver da página (limiar 0,18 da área)
  // nunca chega a marcar `vis` e o cabeçalho do cartão ficava invisível (IM, 16/12). Montou a cena, a lâmina está à vista.
  sec.classList.add('vis');
  sec.classList.add('vivo3d'); // antes de medir: o palco muda de tamanho com a classe (o canvas saía esticado)
  medir();
  if (final) { desenhar(N - 1); sec.setAttribute('data-pronto', '1'); return; }
  addEventListener('scroll', () => { alvo = alvoRol(); pedir(); }, { passive: true });
  addEventListener('resize', () => { medir(); alvo = alvoRol(); atual = alvo; pedir(); });
  desenhar(atual);
  sec.setAttribute('data-pronto', '1');
}
