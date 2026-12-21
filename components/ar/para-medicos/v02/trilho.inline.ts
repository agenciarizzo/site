// O JS dos trilhos da v02 (/para-medicos/v02), como `<script>` cru (zero "use client", como o
// montagem.inline.ts da atual). Necessidade real, pedida pelo dono em 2026-12-21: "o slider
// está difícil de navegar para a direita". Rolagem lateral pura não se descobre no
// computador (mouse não rola de lado e a barra é fina), então:
//   · as setas ← → aparecem (nascem `hidden`: sem JS, o trilho continua rolando de lado
//     com o dedo, a barra e o teclado) e andam uma tela do trilho por clique;
//   · cada seta apaga sozinha na ponta (sem "avançar" que não avança);
//   · com o MOUSE dá pra arrastar o trilho (no toque o navegador já arrasta, e o snap
//     encaixa a peça); arrastar não vira clique no vídeo;
//   · nenhum listener de rolagem roda por quadro: o estado das setas é lido no `scroll`
//     com rAF, e só existe enquanto a pessoa mexe.
export const TRILHO_V02_JS = `
(function(){
  var caixas = document.querySelectorAll('[data-trilho]');
  for (var i = 0; i < caixas.length; i++) ligar(caixas[i]);

  function ligar(caixa){
    var ul = caixa.querySelector('.pm-trilho');
    var setas = caixa.querySelectorAll('[data-seta]');
    if (!ul || !setas.length) return;
    var ant = setas[0], prox = setas[1];
    ant.hidden = false; prox.hidden = false;
    caixa.setAttribute('data-ligado', '');

    function passo(){ return Math.max(ul.clientWidth * 0.8, 240); }
    function estado(){
      var max = ul.scrollWidth - ul.clientWidth - 4;
      ant.disabled = ul.scrollLeft <= 4;
      prox.disabled = ul.scrollLeft >= max;
      caixa.toggleAttribute('data-inicio', ant.disabled);
      caixa.toggleAttribute('data-fim', prox.disabled);
    }
    var pedido = 0;
    ul.addEventListener('scroll', function(){
      if (pedido) return;
      pedido = requestAnimationFrame(function(){ pedido = 0; estado(); });
    }, { passive: true });
    window.addEventListener('resize', estado, { passive: true });
    for (var j = 0; j < setas.length; j++) setas[j].addEventListener('click', function(){
      ul.scrollBy({ left: Number(this.getAttribute('data-seta')) * passo(), behavior: 'smooth' });
    });
    estado();

    // arrastar com o mouse (o toque o navegador já resolve)
    var x0 = 0, s0 = 0, arrastando = false, moveu = false;
    ul.addEventListener('pointerdown', function(e){
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      arrastando = true; moveu = false; x0 = e.clientX; s0 = ul.scrollLeft;
    });
    window.addEventListener('pointermove', function(e){
      if (!arrastando) return;
      var dx = e.clientX - x0;
      if (!moveu && Math.abs(dx) > 6) { moveu = true; ul.setAttribute('data-arrastando', ''); }
      if (moveu) { ul.scrollLeft = s0 - dx; e.preventDefault(); }
    });
    window.addEventListener('pointerup', function(){
      if (!arrastando) return;
      arrastando = false;
      ul.removeAttribute('data-arrastando');
    });
    ul.addEventListener('click', function(e){ if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
    ul.addEventListener('dragstart', function(e){ e.preventDefault(); });
  }
})();
`;
