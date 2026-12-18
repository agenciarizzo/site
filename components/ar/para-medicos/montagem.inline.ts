// O JS da landing /para-medicos, como `<script>` cru (zero "use client", como o
// components/Medicao.tsx e o portão do WhatsApp). Necessidade real, a pedido do dono
// (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §7, decisão 1 de 17/12): a montagem em
// passos e a janela ao sair, que são o molde que convertia em 2022.
//
// SEM JS a página continua funcionando: o `<form>` aparece inteiro, com os 4 grupos um
// embaixo do outro, e posta nativo na rota do servidor. O script só melhora: mostra um
// passo por vez, confere cada passo antes de seguir, leva o clique do anúncio guardado
// pelo Medicao (gclid, UTM) nos campos escondidos e mede o funil.
//
// Eventos (GA4 + dataLayer): `montagem_inicio` (respondeu o 1º passo) e
// `montagem_passo` (chegou ao passo n) são passos de funil, NUNCA conversão. A
// conversão é `proposta_enviada`, contada na página do fim (RECEBIDO, abaixo), e só
// quando o servidor confirmou o envio (cookie de vida curta posto pela rota).

export const MONTAGEM_JS = `
(function(){
  var f = document.getElementById('pm-form');
  if (!f) return;
  var passos = [].slice.call(f.querySelectorAll('[data-passo]'));
  var prog = f.querySelector('[data-prog]');
  var barra = f.querySelector('[data-barra]');
  var falta = f.querySelector('[data-falta]');
  var atual = 0;

  function medir(nome, extra){
    try{
      var p = { pagina: '/para-medicos' };
      for (var k in extra) p[k] = extra[k];
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: nome, montagem: p });
      if (typeof window.gtag === 'function') window.gtag('event', nome, p);
    }catch(e){}
  }
  function tipo(){
    var r = f.querySelector('input[name="tipo"]:checked');
    return r ? r.value : '';
  }
  // Só o registro do tipo escolhido fica ligado (CRM + UF ou CNPJ).
  function ajustar(){
    var t = tipo();
    [].forEach.call(f.querySelectorAll('[data-so]'), function(g){
      var on = g.getAttribute('data-so') === t;
      g.hidden = !on;
      [].forEach.call(g.querySelectorAll('input,select'), function(i){ i.disabled = !on; i.required = on; });
    });
  }
  function ir(n, foco){
    atual = n;
    passos.forEach(function(p, i){ p.hidden = i !== n; });
    if (prog) prog.textContent = 'Passo ' + (n + 1) + ' de ' + passos.length;
    if (barra) barra.style.width = ((n + 1) / passos.length * 100) + '%';
    if (foco) {
      var c = passos[n].querySelector('input:not([type="radio"]):not([type="checkbox"]):not([type="hidden"]):not([disabled]),select:not([disabled])');
      if (c) { try{ c.focus({ preventScroll: true }); }catch(e){} }
    }
    if (n > 0) medir('montagem_passo', { passo: n + 1, tipo: tipo() });
  }
  function cnpjOk(v){
    var d = String(v || '').replace(/\\D/g, '');
    if (d.length !== 14 || /^(\\d)\\1{13}$/.test(d)) return false;
    function dv(base){
      var pesos = base.length === 12 ? [5,4,3,2,9,8,7,6,5,4,3,2] : [6,5,4,3,2,9,8,7,6,5,4,3,2];
      var s = 0;
      for (var i = 0; i < base.length; i++) s += Number(base[i]) * pesos[i];
      var r = s % 11;
      return r < 2 ? 0 : 11 - r;
    }
    var d1 = dv(d.slice(0, 12));
    var d2 = dv(d.slice(0, 12) + d1);
    return d.slice(12) === String(d1) + String(d2);
  }
  function zapOk(v){
    var d = String(v || '').replace(/\\D/g, '');
    if (d.length >= 12 && d.indexOf('55') === 0) d = d.slice(2);
    if (d.charAt(0) === '0') d = d.slice(1);
    if (d.length !== 10 && d.length !== 11) return false;
    if (Number(d.slice(0, 2)) < 11) return false;
    return !(d.length === 11 && d.charAt(2) !== '9');
  }
  function valido(n){
    var cnpj = f.querySelector('input[name="cnpj"]');
    if (cnpj && !cnpj.disabled) cnpj.setCustomValidity(cnpjOk(cnpj.value) ? '' : 'Confira o CNPJ.');
    var zap = f.querySelector('input[name="whatsapp"]');
    if (zap) zap.setCustomValidity(zapOk(zap.value) ? '' : 'Informe o WhatsApp com DDD.');
    var cs = passos[n].querySelectorAll('input,select');
    for (var i = 0; i < cs.length; i++) {
      if (!cs[i].disabled && !cs[i].checkValidity()) { cs[i].reportValidity(); return false; }
    }
    if (passos[n].getAttribute('data-passo') === 'blocos') {
      var tem = !!f.querySelector('input[name="bloco"]:checked');
      if (falta) falta.hidden = tem;
      if (!tem) return false;
    }
    return true;
  }

  // O clique do anúncio que o Medicao guardou viaja no formulário (a edge grava no lead).
  try{
    ['gclid','gbraid','wbraid','fbclid','msclkid'].forEach(function(k){
      var v = localStorage.getItem('ar_' + k), c = f.querySelector('input[name="' + k + '"]');
      if (v && c) c.value = v;
    });
    var u = JSON.parse(localStorage.getItem('ar_utm') || 'null');
    if (u && typeof u.ts === 'number' && Date.now() - u.ts < 90 * 864e5) {
      ['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(function(k){
        var c = f.querySelector('input[name="' + k + '"]');
        if (u[k] && c) c.value = u[k];
      });
    }
  }catch(e){}

  f.setAttribute('data-js', '');
  ajustar();
  ir(0, false);

  [].forEach.call(f.querySelectorAll('input[name="tipo"]'), function(r){
    // 'click' e não 'change': quem volta ao 1º passo e toca na MESMA opção também segue.
    r.addEventListener('click', function(){
      ajustar();
      medir('montagem_inicio', { tipo: tipo() });
      ir(1, true);
    });
  });
  f.addEventListener('click', function(e){
    var b = e.target && e.target.closest ? e.target.closest('[data-vai]') : null;
    if (!b) return;
    e.preventDefault();
    if (b.getAttribute('data-vai') === 'volta') { ir(Math.max(0, atual - 1), false); return; }
    if (valido(atual)) ir(Math.min(passos.length - 1, atual + 1), true);
  });
  f.addEventListener('change', function(e){
    if (e.target && e.target.name === 'bloco' && falta && f.querySelector('input[name="bloco"]:checked')) falta.hidden = true;
  });
  // Enter num campo de texto anda um passo, em vez de enviar o formulário pela metade.
  f.addEventListener('keydown', function(e){
    if (e.key !== 'Enter' || atual === passos.length - 1) return;
    var t = e.target;
    if (t && t.tagName === 'INPUT' && t.type !== 'radio' && t.type !== 'checkbox') {
      e.preventDefault();
      if (valido(atual)) ir(atual + 1, true);
    }
  });
  var enviado = false;
  f.addEventListener('submit', function(e){
    for (var n = 0; n < passos.length; n++) {
      if (!valido(n)) { e.preventDefault(); ir(n, true); valido(n); return; }
    }
    if (enviado) { e.preventDefault(); return; }
    enviado = true;
    try{ sessionStorage.setItem('pm_enviou', '1'); }catch(err){}
    var bt = f.querySelector('button[type="submit"]');
    if (bt) bt.setAttribute('aria-busy', 'true');
  });

  // Os botões "Montar proposta" do corpo: levam à montagem e põem o foco nela.
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[data-cta="montar"]') : null;
    if (!a) return;
    medir('montar_click', { lugar: a.getAttribute('data-lugar') || 'corpo' });
    var d = document.getElementById('pm-sair');
    if (d && d.open) d.close();
  });

  // A janela ao sair: só com mouse (no telefone não existe "sair pelo topo"), uma vez
  // por visita, e nunca pra quem já enviou.
  var d = document.getElementById('pm-sair');
  if (d && typeof d.showModal === 'function' && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    var viu = false;
    try{ viu = !!sessionStorage.getItem('pm_sair') || !!sessionStorage.getItem('pm_enviou'); }catch(e){}
    var chegou = Date.now();
    document.addEventListener('mouseout', function(e){
      if (viu || e.relatedTarget || e.clientY > 0 || Date.now() - chegou < 4000) return;
      viu = true;
      try{ sessionStorage.setItem('pm_sair', '1'); }catch(err){}
      medir('janela_sair', { passo: atual + 1 });
      try{ d.showModal(); }catch(err){}
    });
    d.addEventListener('click', function(e){
      if (e.target === d || (e.target.closest && e.target.closest('[data-fecha]'))) d.close();
    });
  }
})();
`;

// A página do fim. A conversão só conta com o cookie que a rota do servidor põe quando
// a edge confirmou (visita direta à URL não soma), e uma vez só. `Lead` no Pixel: aqui
// é lead de verdade (contato + CRM ou CNPJ), diferente do `proposta_click`, que é clique.
export const RECEBIDO_JS = `
(function(){
  try{
    if (!/(?:^|;\\s*)pm_enviado=1/.test(document.cookie)) return;
    document.cookie = 'pm_enviado=; Path=/para-medicos; Max-Age=0; SameSite=Lax';
    var p = { pagina: '/para-medicos' };
    ['gclid','gbraid','wbraid','fbclid','msclkid'].forEach(function(k){
      var v = localStorage.getItem('ar_' + k);
      if (v) p[k] = v;
    });
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'proposta_enviada', proposta: p });
    var mandar = function(){
      if (typeof window.gtag === 'function') window.gtag('event', 'proposta_enviada', p);
      if (typeof window.fbq === 'function') window.fbq('track', 'Lead');
      window.uetq = window.uetq || [];
      window.uetq.push('event', 'proposta_enviada', { event_category: 'conversao', event_label: '/para-medicos' });
    };
    // gtag já existe (o bloco de consentimento o define antes); o fbq chega depois do load.
    if (document.readyState === 'complete') mandar(); else window.addEventListener('load', function(){ setTimeout(mandar, 300); });
  }catch(e){}
})();
`;

// O pedaço que roda CEDO (logo depois do </form>, antes da 1ª pintura): só marca o formulário com JS e esconde os passos
// 2 a 4. O resto (MONTAGEM_JS, no fim da página) refaz o mesmo, sem efeito, e liga a navegação.
export const MONTAGEM_CEDO_JS = `
(function(){
  var f = document.getElementById('pm-form');
  if (!f) return;
  f.setAttribute('data-js', '');
  var p = f.querySelectorAll('[data-passo]');
  for (var i = 1; i < p.length; i++) p[i].hidden = true;
})();
`;
