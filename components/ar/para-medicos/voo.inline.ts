// O carregador do voo de drone do herói (rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §9.4), como `<script>` cru logo
// depois do herói: zero "use client" (regra 5 do site), como a montagem (montagem.inline.ts).
//
// A RESERVA é o herói CSS de hoje (o relevo do Teatro, §9.2). O voo só entra quando dá: computador (≥ 901 px), WebGL,
// sem movimento reduzido e sem economia de dados. Nesse caso o relevo CSS espera parado (o 1º quadro dele é invisível)
// e o three.js só é pedido DEPOIS do `load`, numa folga do navegador: texto e montagem já estão na tela e nunca
// esperam. Se o voo não começar em 4 s (rede lenta, erro), o carregador desiste e o relevo CSS roda como sempre.
//
// O celular fica com o herói CSS: a medição do §9.4 (Lighthouse celular) decide isso, não o gosto.

export const VOO_JS = `
(function(){
  var h = document.querySelector('.pm-hero');
  if (!h || !window.matchMedia) return;
  if (!matchMedia('(min-width: 901px)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = navigator.connection;
  if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
  try {
    var t = document.createElement('canvas');
    if (!(t.getContext('webgl2') || t.getContext('webgl'))) return;
  } catch (e) { return; }
  h.classList.add('pm-voo-espera');
  var desiste = setTimeout(function(){ h.classList.remove('pm-voo-espera'); }, 4000);
  function ir(){
    import('/para-medicos/voo/voo.js')
      .then(function(m){ return m.voar(h, { comecou: function(){ clearTimeout(desiste); } }); })
      .catch(function(){ clearTimeout(desiste); h.classList.remove('pm-voo-espera', 'pm-voo-on'); });
  }
  function folga(){ (window.requestIdleCallback || function(f){ setTimeout(f, 200); })(ir, { timeout: 1500 }); }
  if (document.readyState === 'complete') folga(); else addEventListener('load', folga, { once: true });
})();
`;
