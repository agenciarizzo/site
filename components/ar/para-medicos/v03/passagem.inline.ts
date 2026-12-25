// O pouco de JS que a passagem (v03) tem a mais que a montagem. `<script>` cru, zero "use client".

/** Quem vem da peça chega com os itens dela marcados: `/para-medicos?servicos=site,redes`. */
export const DESTINO_JS = `
(function(){
  try{
    var q = (new URLSearchParams(location.search).get('servicos') || '').split(',');
    [].forEach.call(document.querySelectorAll('#pm-form input[name="bloco"]'), function(c){
      if (q.indexOf(c.value) >= 0) c.checked = true;
    });
  }catch(e){}
})();
`;

/** Guarda o resumo do pedido nesta aba, pro cartão de embarque da página do fim. Nada disto sai do navegador.
 *  Roda DEPOIS do MONTAGEM_JS: se ele barrou o envio (campo faltando), não guarda. */
export const GUARDA_CARTAO_JS = `
(function(){
  var f = document.getElementById('pm-form');
  if (!f) return;
  // O MONTAGEM_JS confere o WhatsApp a cada passo, e aqui ele só aparece no último: sem limpar ao
  // digitar, o aviso de quando estava vazio ficava preso e o navegador barrava o envio.
  var w = f.querySelector('[name="whatsapp"]');
  if (w) w.addEventListener('input', function(){ w.setCustomValidity(''); });
  f.addEventListener('submit', function(e){
    if (e.defaultPrevented) return;
    try{
      var v = function(n){ var c = f.querySelector('[name="' + n + '"]'); return c ? c.value.trim() : ''; };
      var s = [].map.call(f.querySelectorAll('input[name="bloco"]:checked'), function(c){ return c.getAttribute('data-rotulo'); });
      sessionStorage.setItem('pm_cartao', JSON.stringify({ passageiro: v('nome'), origem: v('especialidade') + ', ' + v('cidade'), destino: s }));
    }catch(err){}
  });
})();
`;

/** Preenche o cartão de embarque. Sem o resumo (visita direta, outra aba), o cartão fica só com o texto. */
export const CARTAO_JS = `
(function(){
  try{
    var d = JSON.parse(sessionStorage.getItem('pm_cartao') || 'null');
    var c = document.getElementById('v3-cartao');
    if (!d || !c) return;
    c.querySelector('[data-c="passageiro"]').textContent = d.passageiro;
    c.querySelector('[data-c="origem"]').textContent = d.origem;
    c.querySelector('[data-c="destino"]').textContent = d.destino.join(', ');
    c.hidden = false;
  }catch(e){}
})();
`;

/** O avião decola só com o envio confirmado: o mesmo cookie que libera a conversão. Roda ANTES do RECEBIDO_JS, que o apaga. */
export const DECOLA_JS = `
(function(){
  if (/(?:^|;\\s*)pm_enviado=1/.test(document.cookie)) document.documentElement.setAttribute('data-decola', '');
})();
`;
