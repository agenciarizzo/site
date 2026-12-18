// Medição do site — server component, zero `"use client"`.
//
// Portado do que rodava via Cloudflare Zaraz no site antigo. **O Zaraz não roda mais:**
// o DNS do domínio aponta direto pra Vercel (sem proxy laranja da Cloudflare), então
// desde o cutover não havia GA4, Pixel nem captura de GCLID. Trazer isso pro código
// resolve de vez — não depende mais de o domínio estar atrás da Cloudflare.
//
// O que NÃO veio junto: o widget de chat. Ele dizia que os sites são "WordPress
// otimizados" (contradiz o comunicado do fim do WordPress) e oferecia proposta em
// widget — o funil real tem duas portas (FUNIL_ENTRADA_MAPA §5): WhatsApp e o
// /proposta do APP; o site só aponta, nunca embute formulário.
import Script from "next/script";
import { BING_UET_ID, GA4_ID, META_PIXEL_ID, MEDIR } from "@/lib/site";
import { ROTA_PRIVACIDADE } from "@/lib/nav";

// Guarda os identificadores de clique de anúncio ASSIM QUE A PÁGINA ABRE (antes de
// qualquer navegação), pra sobreviver ao caminho "clicou no anúncio → leu a carta →
// voltou depois → chamou no WhatsApp". `gbraid`/`wbraid` são os substitutos do `gclid`
// quando o navegador restringe cookie (iOS); `fbclid` é o equivalente do Meta e
// `msclkid` o do Microsoft Advertising (Bing) — sem ele, a campanha do Bing lê como
// tráfego direto a conversa que ela mesma pagou numa visita anterior.
//
// 2026-10-01 — a UTM entra junto (pedido do cliente): o Ads tem o gclid, mas Meta,
// e-mail, QR e parceiro só têm a UTM, e sem ela o lead do app nasce sem origem. Ela é
// guardada como UM CONJUNTO (`ar_utm`, JSON com o carimbo): chegou campanha nova, o
// conjunto inteiro é trocado, porque misturar o `utm_source` de uma campanha com o
// `utm_campaign` de outra inventa uma origem que não existiu. Como os identificadores,
// é first-party e fica no navegador da pessoa: nada sai daqui até o clique na porta
// fria (CONVERSAO_CTA) e não depende do aceite, porque não é cookie nem vai a terceiro.
const CAPTURA_CLIQUE_PAGO = `
(function(){
  try{
    var q = new URLSearchParams(window.location.search);
    ['gclid','gbraid','wbraid','fbclid','msclkid'].forEach(function(k){
      var v = q.get(k);
      if (v) { localStorage.setItem('ar_'+k, v); localStorage.setItem('ar_'+k+'_ts', String(Date.now())); }
    });
    var utm = {}, tem = false;
    ['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(function(k){
      var v = q.get(k);
      if (v) { utm[k] = v.slice(0, 255); tem = true; }
    });
    if (tem) { utm.ts = Date.now(); localStorage.setItem('ar_utm', JSON.stringify(utm)); }
  }catch(e){}
})();
`;

// As conversões deste site: clique no WhatsApp (porta quente) e clique no "montar
// proposta" (porta fria 24/7 do app — rizzo-os → docs/FUNIL_ENTRADA_MAPA.md §5).
// Um listener delegado na fase de captura pega todos os links wa.me e os marcados
// com data-cta="proposta" (CTA, rodapé), sem onClick em componente nenhum, e leva
// junto o identificador do anúncio que trouxe a pessoa. gtag usa sendBeacon, então
// o evento sobrevive à navegação. O evento whatsapp_click preserva nome e payload
// de sempre — histórico do GA4 não quebra.
//
// 2026-08-13 — o `whatsapp_click` MUDOU DE LUGAR, e isso é o ponto da entrega: o
// único `wa.me` que existe no site agora é o botão de dentro do portão
// (`/whatsapp`), atrás de uma confirmação humana. O botão que LEVA ao portão
// (`a[data-wa]`, no topo, na barra do celular e no rodapé) dispara
// `portao_whatsapp`, que é passo de funil e NÃO deve ser marcado como conversão —
// é exatamente ele que um robô de campanha clicaria. Em Ads/Meta, conversão é
// `whatsapp_click` e `proposta_click`; `portao_whatsapp` serve pra medir quanta
// gente desiste no portão.
//
// 2026-09-15 — o Microsoft Ads (Bing) entrou como terceira plataforma e a regra
// vale igual lá: no UET, meta de conversão é `whatsapp_click` e `proposta_click`;
// `portao_whatsapp` fica como evento de funil e NÃO vira meta — é o clique que o
// robô de campanha dá.
const CONVERSAO_CTA = `
(function(){
  document.addEventListener('click', function(e){
    var alvo = e.target;
    if (!alvo || typeof alvo.closest !== 'function') return;
    var link = alvo.closest('a[href*="wa.me"], a[data-cta="proposta"], a[data-wa]');
    if (!link) return;
    var proposta = link.getAttribute('data-cta') === 'proposta';
    var portao = link.hasAttribute('data-wa');
    var ids = {};
    try{
      ['gclid','gbraid','wbraid','fbclid','msclkid'].forEach(function(k){
        var v = localStorage.getItem('ar_'+k);
        if (v) ids[k] = v;
      });
    }catch(err){}
    // 2026-09-17 — o identificador do clique VIAJA na query da porta fria.
    // O /proposta mora em OUTRO domínio (o app), e localStorage não cruza origem:
    // sem isso o app grava a proposta sem saber de qual anúncio ela nasceu, e lead
    // sem gclid gravado não vira importação de conversão offline depois — que é o
    // único jeito de o Ads aprender com quem virou cliente, e não com quem só
    // clicou. O site só ENTREGA o identificador; guardar, e devolver ao Ads quando
    // o acesso for liberado, é do RizzoOS.
    // A UTM viaja na mesma query (2026-10-01), só se for da janela de 90 dias, a mesma
    // do clique (o app descarta o que for mais velho que isso). Parâmetro que o link já
    // traz não é sobrescrito.
    var utm = null;
    try{
      var ru = JSON.parse(localStorage.getItem('ar_utm') || 'null');
      if (ru && typeof ru.ts === 'number' && Date.now() - ru.ts < 90 * 864e5) utm = ru;
    }catch(err){}
    if (proposta) {
      try{
        var u = new URL(link.getAttribute('href'), window.location.href);
        Object.keys(ids).forEach(function(k){
          if (!u.searchParams.has(k)) u.searchParams.set(k, ids[k]);
        });
        if (utm) ['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(function(k){
          if (utm[k] && !u.searchParams.has(k)) u.searchParams.set(k, utm[k]);
        });
        link.href = u.toString();
      }catch(err){}
    }
    var p = { pagina: window.location.pathname, destino: link.getAttribute('href') };
    // 2026-10-01 — QUAL botão (pedido do cliente): no celular só 35% de quem tocava o
    // WhatsApp abria a conversa, e o suspeito é o toque acidental na barra fixa do
    // polegar. Sai do lugar do link na página, sem atributo novo em componente nenhum:
    // polegar · menu · topo · rodape · hero (1ª seção do conteúdo) · corpo.
    var botao = 'corpo';
    if (link.closest('.polegar')) botao = 'polegar';
    else if (link.closest('.menu-painel')) botao = 'menu';
    else if (link.closest('header')) botao = 'topo';
    else if (link.closest('footer')) botao = 'rodape';
    else {
      var secao = link.closest('section');
      var primeira = document.querySelector('main section') || document.querySelector('section');
      if (secao && secao === primeira) botao = 'hero';
    }
    if (portao || proposta) p.botao = botao;
    // no portão, a página que gerou a conversa é a de ORIGEM, não a porta
    var origem = link.getAttribute('data-origem');
    if (origem) p.origem = origem;
    Object.keys(ids).forEach(function(k){ p[k] = ids[k]; });
    window.dataLayer = window.dataLayer || [];
    // UET (Bing): mesmo NOME de evento do GA4, pra a meta do Microsoft Ads casar
    // por 'action' sem inventar um segundo vocabulário. O event_label é a página
    // que gerou o contato — no portão, a de ORIGEM, não a porta. O uetq nasce
    // array e é reproduzido quando o bat.js carrega, então clique de 1 segundo
    // não se perde. Sem identificador de clique no payload: o msclkid o próprio
    // UET casa pelo cookie dele.
    var uet = function(nome, cat){
      try{
        window.uetq = window.uetq || [];
        window.uetq.push('event', nome, { event_category: cat, event_label: p.origem || p.pagina });
      }catch(err){}
    };
    if (portao) {
      window.dataLayer.push({ event: 'portao_whatsapp', portao: p });
      if (typeof window.gtag === 'function') window.gtag('event', 'portao_whatsapp', p);
      uet('portao_whatsapp', 'funil');
    } else if (proposta) {
      window.dataLayer.push({ event: 'proposta_click', proposta: p });
      if (typeof window.gtag === 'function') window.gtag('event', 'proposta_click', p);
      // 2026-10-04 — evento PERSONALIZADO, não o padrão Lead: o pixel é o mesmo
      // do app (570897230132103), e lá o Lead sai no código confirmado, que é o
      // cadastro de verdade. Com o clique também chamado de Lead, a Meta somava
      // ~10 cliques pra 1 cadastro (rizzo-os, docs/AQUISICAO_AR_MAPA.md §1.7).
      if (typeof window.fbq === 'function') window.fbq('trackCustom', 'proposta_click');
      uet('proposta_click', 'conversao');
    } else {
      window.dataLayer.push({ event: 'whatsapp_click', whatsapp: p });
      if (typeof window.gtag === 'function') window.gtag('event', 'whatsapp_click', p);
      if (typeof window.fbq === 'function') window.fbq('track', 'Contact');
      uet('whatsapp_click', 'conversao');
    }
  }, true);
  // 2026-11-29 — a 2ª porta (rizzo-os → SITE_MANIFESTO_MAPA §53): o formulário de
  // /contato posta em /api/contato, que só devolve pra '/contato#enviado' quando o
  // e-mail SAIU. É conversão (como o whatsapp_click), contada uma vez por sessão
  // pra recarregar a página não somar de novo.
  try{
    if (window.location.pathname === '/contato' && window.location.hash === '#enviado' && !sessionStorage.getItem('ar_form_enviado')) {
      sessionStorage.setItem('ar_form_enviado', '1');
      var pf = { pagina: '/contato' };
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'formulario_contato', formulario: pf });
      if (typeof window.gtag === 'function') window.gtag('event', 'formulario_contato', pf);
      if (typeof window.fbq === 'function') window.fbq('track', 'Contact');
      window.uetq = window.uetq || [];
      window.uetq.push('event', 'formulario_contato', { event_category: 'conversao', event_label: '/contato' });
    }
  }catch(err){}
})();
`;

// ── Consentimento, para as TRÊS tags ─────────────────────────────────────────
// Default NEGADO, não banner-modal. O motivo é medido: modal tapa a primeira dobra,
// atrasa o LCP e transforma consentimento em reflexo de fechar janela. Aqui as três
// plataformas já entram sabendo que não podem gravar cookie de anúncio; se a pessoa
// aceitar, um `update` libera as três de uma vez.
//
// Isto responde o comentário que estava no BING_UET desde a entrada da tag do Bing:
// "as duas rodariam juntas na mesma carga — negar e conceder no mesmo instante não é
// consentimento". Estava certo, e o conserto não era tirar o Consent Mode do Bing: era
// dar um aceite de verdade pros três. Agora existe, e o `update` mora nele.
//
// Cada plataforma tem a sua forma, e nenhuma delas é intercambiável:
//   · GA4    — gtag('consent', …) com os 4 sinais v2
//   · Bing   — window.uetq.push('consent', …), ENFILEIRADO antes do bat.js carregar
//              (o snippet faz `o.q = w.uetq` e a UET repassa a fila antes do pageLoad)
//   · Pixel  — fbq('consent','revoke'), que só existe depois do snippet dele; por isso
//              mora lá dentro, antes do `init`
//
// `security_storage` e `functionality_storage` nascem liberados: são o que faz o site
// funcionar, não rastreamento.
//
// Roda como `<script>` cru no topo do <body>, ANTES do gtag.js e do bat.js — default
// que chega depois da tag não vale nada.
//
// 2026-10-01 — A DECISÃO É UMA SÓ PRO SITE E PRO APP. Antes ela morava no
// `localStorage` deste domínio, que o app (`app.agenciarizzo.com.br`) não enxerga: quem
// aceitava aqui via a faixa de novo no /proposta, e a medição do funil só começava no
// 2º aceite. Agora a decisão é o cookie `ar_consent` em `.agenciarizzo.com.br`, lido
// e escrito pelos dois lados (rizzo-os → `src/lib/medicao/consent.ts`, a mesma
// constante). O valor é versionado (`v3:granted` | `v3:denied`): v3 é a 1ª versão
// cujo texto vale nos dois lados (as duas faixas nomeiam Google, Meta e Microsoft e
// dizem que a escolha vale no site e na proposta). A decisão antiga deste site
// (`localStorage.ar_consent` = granted|denied, dada sob o texto anterior) continua
// valendo AQUI, e só aqui: não vira cookie, porque não foi dada sob o texto que
// fala do app.
const CONSENTIMENTO = `
(function(){
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = gtag;
  var NEGADO = { ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'denied' };
  var LIBERADO = { ad_storage:'granted', ad_user_data:'granted', ad_personalization:'granted', analytics_storage:'granted' };
  gtag('consent','default', Object.assign({ functionality_storage:'granted', security_storage:'granted', wait_for_update: 500 }, NEGADO));
  window.uetq = window.uetq || [];
  window.uetq.push('consent', 'default', { ad_storage: 'denied' });
  var escolha = null;
  try {
    var m = document.cookie.match(/(?:^|;\\s*)ar_consent=([^;]*)/);
    var v = m ? decodeURIComponent(m[1]) : '';
    if (v === 'v3:granted') escolha = 'granted';
    else if (v === 'v3:denied') escolha = 'denied';
  } catch(e){}
  if (!escolha) {
    try {
      var l = localStorage.getItem('ar_consent');
      if (l === 'granted' || l === 'denied') escolha = l;
    } catch(e){}
  }
  if (escolha === 'granted') {
    gtag('consent','update', LIBERADO);
    window.uetq.push('consent', 'update', { ad_storage: 'granted' });
  }
  window.__arConsent = { LIBERADO: LIBERADO, escolha: escolha };
})();
`;

// O aviso. Faixa discreta no pé da tela, e só pra quem ainda não decidiu — quem já
// decidiu nunca mais vê. Sem JS nada disso roda e nada é medido de todo jeito, então a
// faixa nasce `hidden` e é o script que a revela.
const AVISO_CONSENTIMENTO = `
(function(){
  var barra = document.getElementById('ar-consent');
  if (!barra) return;
  var estado = window.__arConsent || {};
  if (estado.escolha) return;
  barra.hidden = false;
  // O cookie vale no domínio inteiro (site + app) só no domínio de verdade; em
  // preview e dev ele fica no host, senão o navegador recusa gravar.
  function gravar(valor){
    var dominio = /(^|\\.)agenciarizzo\\.com\\.br$/.test(location.hostname) ? '; Domain=.agenciarizzo.com.br' : '';
    var seguro = location.protocol === 'https:' ? '; Secure' : '';
    try {
      document.cookie = 'ar_consent=' + encodeURIComponent('v3:' + valor) + dominio + '; Path=/; Max-Age=31536000; SameSite=Lax' + seguro;
    } catch(e){}
  }
  function decidir(valor){
    gravar(valor);
    estado.escolha = valor;
    if (valor === 'granted') {
      if (typeof window.gtag === 'function') window.gtag('consent','update', estado.LIBERADO);
      if (typeof window.fbq === 'function') window.fbq('consent','grant');
      if (window.uetq && typeof window.uetq.push === 'function') window.uetq.push('consent','update',{ ad_storage:'granted' });
    }
    barra.hidden = true;
  }
  barra.querySelector('[data-consent="granted"]').addEventListener('click', function(){ decidir('granted'); });
  barra.querySelector('[data-consent="denied"]').addEventListener('click', function(){ decidir('denied'); });
})();
`;

const GA4 = `
gtag('js', new Date());
gtag('config', '${GA4_ID}');
`;

// O Pixel tem consentimento próprio (`fbq('consent', …)`): revogado antes do `init`,
// ele carrega mas não dispara nada até o `grant` que sai do aviso.
const META_PIXEL = `
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
try { if (!window.__arConsent || window.__arConsent.escolha !== 'granted') fbq('consent', 'revoke'); } catch(e) { fbq('consent', 'revoke'); }
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');
`;

// UET do Microsoft Advertising — a tag base do Bing, como a Microsoft a publica:
// carrega o bat.js e dispara o `pageLoad`. `enableAutoSpaTracking` fica LIGADO
// porque a navegação interna do site é do `next/link` (não recarrega a página);
// sem isso o Bing veria uma pageview só por sessão.
//
// O Consent Mode dele NÃO mora aqui: o `default` negado é enfileirado em
// `window.uetq` pelo bloco CONSENTIMENTO, que roda antes deste script — o snippet
// faz `o.q = w.uetq` e a UET repassa a fila antes do `pageLoad`. O `update` sai do
// aviso, junto com o do GA4 e o do Pixel.
const BING_UET = `
(function(w,d,t,u,o){w[u]=w[u]||[],o.ts=(new Date).getTime();var n=d.createElement(t);
n.src="https://bat.bing.net/bat.js?ti="+o.ti+("uetq"!=u?"&q="+u:""),n.async=1,
n.onload=n.onreadystatechange=function(){var s=this.readyState;s&&"loaded"!==s&&"complete"!==s||
(o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad"),n.onload=n.onreadystatechange=null)};
var i=d.getElementsByTagName(t)[0];i.parentNode.insertBefore(n,i)})
(window,document,"script","uetq",{ti:"${BING_UET_ID}",enableAutoSpaTracking:true});
`;

export function Medicao() {
  if (!MEDIR) return null;
  return (
    <>
      {/* `<script>` cru, não `next/script`: é a primeira coisa dentro do <body>, então roda
          na hora em que o parser chega nele — antes de qualquer estratégia do Next e antes
          de a pessoa conseguir clicar em qualquer coisa. É o que garante o gclid mesmo em
          visita de 2 segundos. */}
      <script dangerouslySetInnerHTML={{ __html: CAPTURA_CLIQUE_PAGO }} />
      {/* Default negado ANTES do gtag.js e do bat.js — depois da tag não vale. */}
      <script dangerouslySetInnerHTML={{ __html: CONSENTIMENTO }} />
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
      <Script id="ar-ga4" strategy="afterInteractive">
        {GA4}
      </Script>
      <Script id="ar-meta-pixel" strategy="afterInteractive">
        {META_PIXEL}
      </Script>
      <Script id="ar-bing-uet" strategy="afterInteractive">
        {BING_UET}
      </Script>
      <Script id="ar-conversao-cta" strategy="afterInteractive">
        {CONVERSAO_CTA}
      </Script>

      <aside className="consent" id="ar-consent" hidden>
        <p>
          Usamos cookies do Google, da Meta e da Microsoft para medir de onde você veio e
          personalizar anúncios. Sem a sua permissão, a medição é agregada e sem cookie de
          anúncio. A escolha vale aqui e no nosso aplicativo.{" "}
          <a href={ROTA_PRIVACIDADE}>Como tratamos seus dados</a>.
        </p>
        <div className="consent-acoes">
          <button type="button" data-consent="denied" className="consent-recusa">
            Só o essencial
          </button>
          <button type="button" data-consent="granted" className="consent-aceita">
            Aceitar
          </button>
        </div>
      </aside>
      {/* `<script>` cru logo depois da faixa (não `next/script` afterInteractive): a faixa aparecia só depois da
          hidratação do Next, segundos depois no celular, e virava a maior pintura tardia da página (LCP de 5 a 8 s no
          Lighthouse celular da /para-medicos; rizzo-os → AR_LANDING_CAMPANHA_MAPA §9.4). O estado vem do CONSENTIMENTO
          do topo do <body>; os cliques só chamam gtag/fbq/uetq se já existirem, como antes. A faixa é fixa: não empurra. */}
      <script id="ar-consent-aviso" dangerouslySetInnerHTML={{ __html: AVISO_CONSENTIMENTO }} />
    </>
  );
}
