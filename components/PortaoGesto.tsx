// O gesto do portão — server component, zero `"use client"`.
//
// O portão (`app/whatsapp/page.tsx`) serve o botão SEM destino: o `wa.me` só é
// montado depois do gesto humano. Quem monta é este script, e ele mora no LAYOUT
// por um motivo medido.
//
// 🔴 O DEFEITO QUE TROUXE ELE PRA CÁ (2026-10-01, medido em produção): a montagem
// morava na própria página, num `<Script id="ar-portao">` do `next/script`. O Next
// roda script inline com `id` UMA VEZ POR ABA (`LoadCache` em
// `next/dist/client/script.js`): na segunda entrada no portão sem recarregar a
// página (voltar e tocar de novo no WhatsApp, ou logo → home → WhatsApp), o React
// desenhava um `#ar-zap` novo, sem `href` e sem ouvinte, e o script não rodava de
// novo. O toque em "Sou uma pessoa" revelava um "Abrir a conversa" que não abria
// nada, e o `whatsapp_click` não saía. Prova (Chromium, iPhone 13 e desktop, com a
// medição e o `wa.me` bloqueados na rede): 1ª entrada abria; 2ª entrada, `href`
// nulo, zero evento, nada abre.
//
// Por isso aqui é DELEGADO, como o `GuardaOrigem`: um `<script>` cru que roda uma
// vez, na hora em que o parser chega nele, e escuta o documento inteiro. Não
// importa quantas vezes o portão é desenhado: o ouvinte é do documento, e o destino
// é montado NO GESTO, a partir do `#ar-zap` que estiver na tela naquele instante.
// De brinde, o toque antes da hidratação também passa a funcionar (o ouvinte já
// existe antes de o React acordar).
//
// Ordem dos ouvintes, que é o que mantém a medição certa: este script roda no
// parse, então o ouvinte de `click` dele é registrado ANTES do `CONVERSAO_CTA` da
// Medicao (`afterInteractive`). Na fase de captura do documento, ouvintes do mesmo
// nó disparam na ordem de registro: quando a medição procura `a[href*="wa.me"]`, o
// `href` e o `data-origem` já foram escritos aqui.
import { CHAVE_ORIGEM, CHAVE_ORIGEM_PAGINA, ROTA_PORTAO, WA_PADRAO } from "@/lib/nav";
import { AR_CLIENT_ID, CRM_CLICK_REF_URL } from "@/lib/site";
import { ORIGEM_WHATSAPP_JS } from "@/lib/origemWhatsapp.inline";

// O CÓDIGO CURTO DA CONVERSA (2026-12-11 · rizzo-os → docs/CRM_CODIGO_CURTO_MAPA.md §5.9),
// explicado aqui fora pra não viajar no HTML de toda página:
//
// Toda conversa termina em `(ref: XXXX)`, de QUALQUER origem (Google, Meta, bio do
// Instagram, Maps, direta). O código NASCE NO BANCO: no gesto humano ("Sou uma pessoa"),
// o portão pede à edge `crm-click-ref` (corpo v2, `text/plain`, teto de 1,5 s) e só
// então monta o destino. A regra de qual origem, qual marca e qual corpo é o NÚCLEO DO
// KIT DA CASA (`lib/origemWhatsapp.ts`, cópia literal, testada no build), embutido
// aqui pelo `lib/origemWhatsapp.inline.ts` (gerado; `scripts/checar-origem.mjs`).
//
//  · Edge ok → `(ref: XXXX)`. Edge fora, lenta ou resposta torta → o Google sai SEM
//    marca (o clique longo NUNCA vai na mensagem) e as outras origens saem com o
//    rótulo `(via …)` do kit.
//  · Recusar no aviso de cookies (`ar_consent` = `v3:denied`, ou a escolha antiga
//    `localStorage.ar_consent` = `denied`, a mesma leitura da Medicao) → nada é
//    guardado, ZERO chamada à edge, e a mensagem sai `(via site)`.
//  · A atribuição (`ar_origem_v2` no localStorage) é capturada em TODA página, no
//    parse, e vale o último toque com sinal por 90 dias (`guardarAtribuicao` do kit).
//    Captura própria, e não a da Medicao, porque esta precisa do toque e da página e
//    tem de rodar em preview também.
//  · O código volta pro lado do toque que o pediu (`mesmoToque`): o mesmo visitante
//    não ganha um 2º código ao voltar ao portão.
//
// Saíram: o modo "gclid" (o clique cru na última linha, ligado de 01/10 a 11/12) e o
// modo "codigo" (sorteava `AR-XXXXX` no navegador e mandava um corpo que nenhuma edge
// entendia).
const GESTO = `
(function(){
  var PADRAO = ${JSON.stringify(WA_PADRAO)};
  var CLIENTE = ${JSON.stringify(AR_CLIENT_ID)};
  var EDGE = ${JSON.stringify(CRM_CLICK_REF_URL)};
  var CHAVE = 'ar_origem_v2';
  var OW;
  try { OW = (${ORIGEM_WHATSAPP_JS})(); } catch(e) { OW = null; }

  function recusou(){
    try{
      var m = document.cookie.match(/(?:^|;\\s*)ar_consent=([^;]*)/);
      var v = m ? decodeURIComponent(m[1]) : '';
      if (v === 'v3:denied') return true;
      if (v === 'v3:granted') return false;
    }catch(e){}
    try{ return localStorage.getItem('ar_consent') === 'denied'; }catch(e){ return false; }
  }
  function ler(){
    try{
      var r = JSON.parse(localStorage.getItem(CHAVE) || 'null');
      return r && r.params && typeof r.capturedAt === 'number' ? r : null;
    }catch(e){ return null; }
  }
  function gravar(a){
    try{ if (a) localStorage.setItem(CHAVE, JSON.stringify(a)); else localStorage.removeItem(CHAVE); }catch(e){}
  }

  // A captura: toda página, no parse. Quem recusou não tem nada guardado.
  if (OW) {
    try{
      if (recusou()) gravar(null);
      else {
        var q = new URLSearchParams(window.location.search), chegou = {};
        ['gclid','gbraid','wbraid','fbclid','utm_source','utm_medium','utm_campaign'].forEach(function(k){
          var v = q.get(k);
          if (v) chegou[k] = v;
        });
        gravar(OW.guardarAtribuicao(ler(), chegou, Date.now(), { toque: OW.novoToque(), pagina: window.location.pathname }));
      }
    }catch(e){}
  }

  // O pedido à edge: o código, ou null em qualquer falha (fora do ar, 4xx/5xx, > 1,5 s).
  function pedir(corpo){
    return new Promise(function(ok){
      var ctl = typeof AbortController === 'function' ? new AbortController() : null;
      var prazo = setTimeout(function(){ if (ctl) ctl.abort(); ok(null); }, 1500);
      try{
        fetch(EDGE, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(corpo), signal: ctl ? ctl.signal : undefined })
          .then(function(r){ return r.ok ? r.json() : null; })
          .then(function(j){ clearTimeout(prazo); ok(j && typeof j.code === 'string' ? j.code : null); })
          .catch(function(){ clearTimeout(prazo); ok(null); });
      }catch(e){ clearTimeout(prazo); ok(null); }
    });
  }

  // Prepara o destino do #ar-zap desta visita (uma vez por elemento: cada entrada no
  // portão desenha um novo, sem href).
  function preparar(a){
    if (a.__ar) return a.__ar;
    var texto = PADRAO;
    try{
      var s = sessionStorage.getItem('${CHAVE_ORIGEM}');
      if (s) texto = s;
      var de = sessionStorage.getItem('${CHAVE_ORIGEM_PAGINA}');
      if (de) a.setAttribute('data-origem', de);
    }catch(e){}
    var atrib = recusou() ? null : ler();
    var marca = OW ? OW.resolverMarca(CLIENTE, atrib, pedir) : Promise.resolve({ marca: '(via site)', codigo: null });
    a.__ar = marca.then(function(r){ return r; }, function(){ return { marca: '', codigo: null }; }).then(function(r){
      if (r.codigo && atrib && OW) {
        var agora = ler();
        if (agora && !agora.codigo && OW.mesmoToque(agora, atrib)) { agora.codigo = r.codigo; gravar(agora); }
      }
      if (r.codigo) a.setAttribute('data-ref', r.codigo);
      var final = r.marca ? texto + '\\n\\n' + r.marca : texto;
      // O destino é MONTADO aqui, nunca servido: o host não existe na fonte.
      a.href = ['https://', a.dataset.h, '.', a.dataset.t, '/', a.dataset.n, '?text='].join('') + encodeURIComponent(final);
    });
    return a.__ar;
  }

  // Abre a conversa uma vez, quando o destino ficar pronto.
  function abrir(a){
    preparar(a).then(function(){
      if (a.__aberto) return;
      a.__aberto = true;
      requestAnimationFrame(function(){ a.click(); });
    });
  }

  // O gesto único: marcou o selo, pede o código, monta e segue o link.
  document.addEventListener('change', function(e){
    var t = e.target;
    if (!t || t.id !== 'sou-pessoa' || !t.checked) return;
    var a = document.getElementById('ar-zap');
    if (a) abrir(a);
  }, true);

  // Toque direto em "Abrir a conversa" antes de o destino ficar pronto: segura o
  // clique e abre quando ficar. Com o href montado, o clique segue normal (e é ele
  // que a Medicao conta como whatsapp_click).
  document.addEventListener('click', function(e){
    var alvo = e.target;
    if (!alvo || typeof alvo.closest !== 'function') return;
    var a = alvo.closest('#ar-zap');
    if (!a || a.getAttribute('href')) return;
    e.preventDefault();
    abrir(a);
  }, true);
})();
`;

export function PortaoGesto() {
  // `<script>` cru, como o GuardaOrigem: roda no parse, uma vez por aba, e o
  // ouvinte é do documento. Fora da Medicao: abrir a conversa é função do site,
  // não medição, e tem de funcionar também em preview e em dev.
  // As linhas de comentário do script ficam no fonte e saem do HTML: ele agora
  // viaja em TODA página, não só no portão.
  return <script dangerouslySetInnerHTML={{ __html: GESTO.replace(/^\s*\/\/.*\n/gm, "") }} />;
}
