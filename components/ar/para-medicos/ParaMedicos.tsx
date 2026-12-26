/* eslint-disable @next/next/no-img-element */
// As peças da landing /para-medicos, REFEITA no molde de 2022 (rizzo-os →
// docs/AR_LANDING_CAMPANHA_MAPA.md §7). Nada aqui vem da home: a 1ª versão importava
// as seções dela e foi reprovada ("parece a home de novo"). Só o rodapé geral é o do
// site (decisão do dono: o rodapé não muda).
//
// · TopoCampanha: logo + a pílula da proposta. Sem menu e sem WhatsApp (a única
//   porta da página é a montagem).
// · HeroMontagem: título curto + a MONTAGEM (Montagem.tsx) já na 1ª dobra, sobre o
//   TEATRO (refino de 18/12): o relevo do Teatro Nacional se ergue na silhueta do
//   prédio e abre até virar a textura do herói. Referência do dono: a intro em Flash
//   do i4u (anos 2000). É componente React renderizado no build e a animação é só
//   CSS (clip-path), então continua zero "use client" (regra 5 do site). Texto e
//   montagem ficam à mão desde o 1º quadro: a animação é fundo, nunca espera.
// · Faixa: a linha Athos nova, desenhada pelo MOTOR (regra 2: nunca à mão).
// · Servicos: as categorias com trabalhos reais do acervo, um trilho por categoria.
// · BotaoMontar / ChamadaMontar: o botão da proposta, 4 vezes no corpo.
// · QuemProcura, Selos, FechoMontar, JanelaSair.
//
// SSG, zero "use client". O JS é um `<script>` cru (montagem.inline.ts), justificado lá.
import { TelasLoja } from "@/components/ar/para-medicos/TelasLoja";
import type { TelaLoja } from "@/content/telas-loja";
import Image from "next/image";
import Link from "next/link";
import { CTA_PROPOSTA } from "@/lib/nav";
import { panoHeroiTeatro, panoLinhaParaMedicos, PANOS_PARA_MEDICOS } from "@/lib/athos/panos";
import { PORTFOLIO, type PecaPortfolio } from "@/content/portfolio";
import { PORTFOLIO_SITES_HOME, PORTFOLIO_VIDEOS } from "@/content/home";
import { SELOS } from "@/content/landing-v3";
import {
  ANCORA_MONTAR,
  CHAMADAS_PARA_MEDICOS,
  FATOS_PARA_MEDICOS,
  HERO_PARA_MEDICOS,
  JANELA_SAIR,
  QUEM_PROCURA,
  RIZZOOS_PARA_MEDICOS,
  SELOS_PARA_MEDICOS,
  SERVICOS_PARA_MEDICOS,
  type CategoriaParaMedicos,
} from "@/content/para-medicos";
import { Montagem } from "./Montagem";
import { PortaProposta } from "@/components/PortaProposta";
import { PecaLightbox } from "@/components/PecaLightbox";
import { slugPeca } from "@/components/PortfolioPecas";
import { enderecoDe } from "@/lib/enderecos";

/** O botão da proposta no corpo: âncora pra montagem (nunca o link do app: a porta é aqui). */
export function BotaoMontar({ lugar, className = "btn" }: { lugar: string; className?: string }) {
  return (
    <a className={className} href={`#${ANCORA_MONTAR}`} data-cta="montar" data-lugar={lugar}>
      {CTA_PROPOSTA} <span aria-hidden>→</span>
    </a>
  );
}

export function TopoCampanha() {
  return (
    <header className="pm-topo">
      <Link className="pm-logo" href="/" aria-label="Agência Rizzo, página inicial">
        <Image src="/logo_horizontal.png" alt="Agência Rizzo, marketing médico digital" width={176} height={35} priority />
      </Link>
      <BotaoMontar lugar="topo" className="btn pm-topo-cta" />
    </header>
  );
}

export function HeroMontagem() {
  const h = HERO_PARA_MEDICOS;
  return (
    <section className="pm-hero" aria-labelledby="h1">
      <TeatroRelevo />
      <div className="pm-hero-texto">
        <p className="rot">{h.kicker}</p>
        <h1 id="h1">
          {h.titulo} <span>{h.destaque}</span>
        </h1>
        <p className="pm-lede">{h.lede}</p>
      </div>
      <div className="pm-cartao" id={ANCORA_MONTAR}>
        <Montagem />
      </div>
    </section>
  );
}

/** O fundo do herói: o pano do motor dentro do recorte animado. Decorativo (aria-hidden). */
export function TeatroRelevo() {
  return (
    <div className="pm-teatro" aria-hidden>
      <div className="pm-teatro-pano" dangerouslySetInnerHTML={{ __html: panoHeroiTeatro() }} />
      <p className="pm-teatro-legenda">Teatro Nacional · relevo de Athos Bulcão, 1966</p>
    </div>
  );
}

export function Faixa({ qual }: { qual: keyof typeof PANOS_PARA_MEDICOS }) {
  const html = panoLinhaParaMedicos(qual);
  return <div className="band pm-faixa" aria-hidden dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Fatos() {
  return (
    <ul className="pm-fatos" aria-label="A Agência Rizzo em números">
      {FATOS_PARA_MEDICOS.map((f) => (
        <li key={f}>{f}</li>
      ))}
    </ul>
  );
}

/* ───────────────────────────────────────── serviços com trabalhos reais ── */

type Video = (typeof PORTFOLIO_VIDEOS)[string];
type Item = { tipo: "peca"; chave: string; p: PecaPortfolio } | { tipo: "video"; chave: string; v: Video };

/** Opções da v02 (2026-12-21). Sem elas, a /para-medicos gera o mesmo HTML de antes.
 *  · `videos`: a lista do trilho de vídeo (a v02 tem a sua, um por cliente);
 *  · `setas`: os botões ← → de cada trilho (o script da v02 os liga; sem JS ficam escondidos),
 *    e cada peça abre GRANDE no lightbox da casa (PecaLightbox, `:target`, zero JS), com as
 *    setas andando pelas peças da mesma categoria (galeria). Peça de site com endereço no
 *    cadastro (lib/enderecos.ts, regra 9) ganha "Ver o site" na legenda e no lightbox. */
export type OpcoesTrilho = { videos?: Record<string, Video>; setas?: boolean; telas?: Record<string, { telas: TelaLoja[]; nota: string }> };

/**
 * As peças de uma categoria, do acervo: as mais novas primeiro (o registro cresce
 * pelo fim), uma por cliente antes de repetir casa. Sites começam pelos curados da
 * home. Categoria sem peça quebra o build (§⚖️: seção de prova vazia não vai ao ar).
 * Com `destaques` (a curadoria), vale só a lista escolhida, conferida contra o acervo.
 */
function itensDa(cat: CategoriaParaMedicos, fonteVideos: Record<string, Video> = PORTFOLIO_VIDEOS): Item[] {
  const max = SERVICOS_PARA_MEDICOS.porCategoria;
  if (cat.destaques) {
    const escolhidas = cat.destaques.map((img) => {
      const p = PORTFOLIO.find((x) => x.imagem === img);
      if (!p) throw new Error(`[para-medicos] destaque fora do acervo em "${cat.id}": ${img}`);
      if (!cat.servicos.includes(p.servico)) throw new Error(`[para-medicos] "${img}" é ${p.servico}, fora de "${cat.id}"`);
      return p;
    });
    if (new Set(escolhidas.map((p) => p.cliente)).size !== escolhidas.length)
      throw new Error(`[para-medicos] cliente repetido na curadoria de "${cat.id}"`);
    if (escolhidas.length < 3) throw new Error(`[para-medicos] categoria "${cat.id}" com ${escolhidas.length} peça(s): mínimo 3`);
    return escolhidas.slice(0, max).map((p) => ({ tipo: "peca", chave: p.imagem, p }));
  }
  let pool = PORTFOLIO.filter((p) => cat.servicos.includes(p.servico)).reverse();
  if (cat.sites) {
    const curados = PORTFOLIO_SITES_HOME.pecas
      .map((img) => PORTFOLIO.find((p) => p.imagem === img))
      .filter((p): p is PecaPortfolio => Boolean(p));
    pool = [...curados, ...pool.filter((p) => !curados.includes(p))];
  }
  const vistos = new Set<string>();
  const primeira: PecaPortfolio[] = [];
  const resto: PecaPortfolio[] = [];
  for (const p of pool) {
    (vistos.has(p.cliente) ? resto : primeira).push(p);
    vistos.add(p.cliente);
  }
  const videos: Item[] = cat.videos
    ? Object.entries(fonteVideos).map(([id, v]) => ({ tipo: "video", chave: `video:${id}`, v }))
    : [];
  const pecas: Item[] = [...primeira, ...resto].map((p) => ({ tipo: "peca", chave: p.imagem, p }));
  const itens = [...videos, ...pecas].slice(0, max);
  if (itens.length < 3) throw new Error(`[para-medicos] categoria "${cat.id}" com ${itens.length} peça(s): mínimo 3`);
  return itens;
}

/** O site no ar de uma peça de SITE, só com endereço no cadastro (regra 9). */
const siteDa = (p: PecaPortfolio) => (p.servico === "Site" ? enderecoDe(p.cliente) : undefined);

function Trilho({ cat, opcoes = {} }: { cat: CategoriaParaMedicos; opcoes?: OpcoesTrilho }) {
  const itens = itensDa(cat, opcoes.videos);
  const idTrilho = `trilho-${cat.id}`;
  const loja = opcoes.telas?.[cat.id];
  const lista = loja ? (
    <TelasLoja telas={loja.telas} id={idTrilho} titulo={cat.titulo} />
  ) : (
    <ul className="pm-trilho" id={opcoes.setas ? idTrilho : undefined} tabIndex={0} aria-label={`Trabalhos de ${cat.titulo}`}>
      {itens.map((it) => {
        const d = it.tipo === "peca" ? it.p : it.v;
        return (
          <li key={it.chave}>
            <figure>
              {it.tipo === "peca" ? (
                <a className="pm-amplia" href={`#${slugPeca(it.p.imagem)}`} aria-label={`Ampliar: ${it.p.alt}`}>
                  <img src={it.p.imagem} alt={it.p.alt} width={it.p.largura} height={it.p.altura} loading="lazy" decoding="async" />
                </a>
              ) : (
                <video muted loop playsInline controls preload="none" poster={it.v.poster} width={it.v.largura} height={it.v.altura} aria-label={it.v.alt}>
                  {it.v.webm && <source src={it.v.webm} type="video/webm" />}
                  <source src={it.v.src} type="video/mp4" />
                </video>
              )}
              <figcaption>
                <b>{d.cliente}</b>
                <span>
                  {d.espec} · {d.praca}
                </span>
                {it.tipo === "peca" && siteDa(it.p) && (
                  <a className="pm-ver-site" href={siteDa(it.p)} target="_blank" rel="noopener">
                    Ver o site <span aria-hidden>↗</span>
                  </a>
                )}
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
  const pecas = loja ? [] : itens.flatMap((it) => (it.tipo === "peca" ? [it.p] : []));
  // `#fechar` não existe na página, de propósito: tira o `:target` da peça sem mover a rolagem (dono,
  // 2026-12-22). Com a âncora da seção, fechar a peça pulava a página para o alto do trilho.
  const galeria = pecas.map((p, i) => (
    <PecaLightbox
      key={p.imagem}
      p={p}
      id={slugPeca(p.imagem)}
      anterior={i > 0 ? slugPeca(pecas[i - 1].imagem) : undefined}
      proxima={i < pecas.length - 1 ? slugPeca(pecas[i + 1].imagem) : undefined}
      voltar="#fechar"
      site={siteDa(p)}
    />
  ));
  if (opcoes.setas)
    return (
      <div className="pm-cat" id={`servico-${cat.id}`}>
        <div className="pm-cat-cabeca">
          <h3>{cat.titulo}</h3>
          <p>{cat.linha}</p>
        </div>
        <div className="pm-trilho-caixa" data-trilho>
          {lista}
          {/* `hidden` até o script da v02 ligar: sem JS, o trilho segue rolando de lado (dedo, barra, teclado). */}
          <button type="button" className="pm-seta pm-seta-ant" data-seta="-1" aria-controls={idTrilho} aria-label={`Voltar em ${cat.titulo}`} hidden>
            <span aria-hidden>←</span>
          </button>
          <button type="button" className="pm-seta pm-seta-prox" data-seta="1" aria-controls={idTrilho} aria-label={`Avançar em ${cat.titulo}`} hidden>
            <span aria-hidden>→</span>
          </button>
        </div>
        {loja && <p className="pm-loja-nota">{loja.nota}</p>}
        {galeria}
      </div>
    );
  return (
    <div className="pm-cat" id={`servico-${cat.id}`}>
      <div className="pm-cat-cabeca">
        <h3>{cat.titulo}</h3>
        <p>{cat.linha}</p>
      </div>
      <ul className="pm-trilho" tabIndex={0} aria-label={`Trabalhos de ${cat.titulo}`}>
        {itens.map((it) => {
          const d = it.tipo === "peca" ? it.p : it.v;
          return (
            <li key={it.chave}>
              <figure>
                {it.tipo === "peca" ? (
                  <img src={it.p.imagem} alt={it.p.alt} width={it.p.largura} height={it.p.altura} loading="lazy" decoding="async" />
                ) : (
                  <video muted loop playsInline controls preload="none" poster={it.v.poster} width={it.v.largura} height={it.v.altura} aria-label={it.v.alt}>
                    {it.v.webm && <source src={it.v.webm} type="video/webm" />}
                    <source src={it.v.src} type="video/mp4" />
                  </video>
                )}
                <figcaption>
                  <b>{d.cliente}</b>
                  <span>
                    {d.espec} · {d.praca}
                  </span>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** `rotuloProposta` (v02, 2026-12-19): na página sem montagem embutida, o botão é o link do
 *  qualificador do app (PortaProposta), com o rótulo dela. Sem ele, a âncora da montagem. */
export function ChamadaMontar({ texto, lugar, rotuloProposta }: { texto: string; lugar: string; rotuloProposta?: string }) {
  return (
    <div className="pm-chamada">
      <p>{texto}</p>
      {rotuloProposta ? <PortaProposta className="btn" rotulo={rotuloProposta} /> : <BotaoMontar lugar={lugar} />}
    </div>
  );
}

/** `so` (v03, 2026-12-22): os ids das categorias à vista, na ordem do registro; o resto fica no
 *  "Ver o portfólio completo". Sem ele, todas. Id que não existe quebra o build. `semTitulo` (dono, 2026-12-22): já começa nos Sites. */
export function Servicos({ rotuloProposta, trilho, so, semTitulo = false }: { rotuloProposta?: string; trilho?: OpcoesTrilho; so?: readonly string[]; semTitulo?: boolean } = {}) {
  const s = SERVICOS_PARA_MEDICOS;
  const fora = so?.find((id) => !s.categorias.some((c) => c.id === id));
  if (fora) throw new Error(`[para-medicos] categoria inexistente: "${fora}"`);
  const [sites, ...demais] = so ? s.categorias.filter((c) => so.includes(c.id)) : s.categorias;
  return (
    <section className="pm-servicos" aria-label={semTitulo ? s.titulo : undefined} aria-labelledby={semTitulo ? undefined : "h-servicos"}>
      {!semTitulo && (
        <>
          <p className="rot">{s.kicker}</p>
          <h2 id="h-servicos" className="h2">
            {s.titulo}
          </h2>
        </>
      )}
      <Trilho cat={sites} opcoes={trilho} />
      <ChamadaMontar texto={CHAMADAS_PARA_MEDICOS.depoisDosSites} lugar="depois-dos-sites" rotuloProposta={rotuloProposta} />
      {demais.map((c) => (
        <Trilho key={c.id} cat={c} opcoes={trilho} />
      ))}
      <p className="pm-completo">
        <Link href="/portfolio">
          {s.completo} <span aria-hidden>→</span>
        </Link>
      </p>
      <ChamadaMontar texto={CHAMADAS_PARA_MEDICOS.depoisDosServicos} lugar="depois-dos-servicos" rotuloProposta={rotuloProposta} />
    </section>
  );
}

/**
 * "O RizzoOS por dentro" (§9.3 do mapa): 4 telas do portal do cliente, cada uma no
 * computador (com o celular por cima) e, abaixo de 901 px, só o celular num trilho
 * que rola de lado. Fundo navy: é o bloco RizzoOS (A4). As imagens são `<img>` com
 * `loading="lazy"`; o print do computador fica `display: none` no telefone, e o
 * `<picture>` troca a fonte dele por um GIF vazio abaixo de 901 px (o Chromium baixa
 * imagem `lazy` escondida: medido em 18/12). Sem chamada própria: a da proposta vem logo antes (fim dos
 * serviços) e logo depois ("quem procura"), e o corpo segue com as 4 do molde de 2022.
 */
const GIF_VAZIO = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export function RizzoosPorDentro() {
  const r = RIZZOOS_PARA_MEDICOS;
  return (
    <section className="pm-os" aria-labelledby="h-os">
      <p className="rot">{r.kicker}</p>
      <h2 id="h-os" className="h2">
        {r.titulo}
      </h2>
      <p className="pm-os-texto">{r.texto}</p>
      <ol className="pm-telas">
        {r.telas.map((t, i) => (
          <li key={t.id} className="pm-tela">
            <figure>
              <div className="pm-tela-palco">
                <picture>
                  {/* abaixo de 901 px o print do computador não aparece: a fonte vazia faz o telefone nem baixar */}
                  <source media="(max-width: 900px)" srcSet={GIF_VAZIO} />
                  <img
                    className="pm-tela-pc"
                    src={`/rizzoos/${t.id}-computador.webp`}
                    alt={`${t.alt}, no computador`}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <img
                  className="pm-tela-cel"
                  src={`/rizzoos/${t.id}-celular.webp`}
                  alt={`${t.alt}, no celular`}
                  width={600}
                  height={1021}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <b aria-hidden>{String(i + 1).padStart(2, "0")}</b>
                <span>
                  <strong>{t.titulo}</strong>
                  {t.texto}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
      <p className="pm-os-nota">{r.nota}</p>
    </section>
  );
}

export function QuemProcura() {
  const q = QUEM_PROCURA;
  return (
    <section className="pm-quem" aria-labelledby="h-quem">
      <p className="rot">{q.kicker}</p>
      <h2 id="h-quem" className="h2">
        {q.titulo}
      </h2>
      <ol className="pm-perfis">
        {q.perfis.map((t, i) => (
          <li key={t}>
            <b aria-hidden>{String(i + 1).padStart(2, "0")}</b>
            <p>{t}</p>
          </li>
        ))}
      </ol>
      <ChamadaMontar texto={CHAMADAS_PARA_MEDICOS.depoisDeQuemProcura} lugar="quem-procura" />
    </section>
  );
}

export function Selos() {
  return (
    <section className="pm-selos" aria-labelledby="h-selos">
      <p className="rot" id="h-selos">
        {SELOS_PARA_MEDICOS.kicker}
      </p>
      <ul>
        {SELOS.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener">
              {"selo" in s ? <img src={s.selo} alt="Selo Google Partner" width={96} height={96} loading="lazy" /> : s.rotulo}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FechoMontar() {
  return (
    <section className="pm-fecho" aria-labelledby="h-fecho">
      <h2 id="h-fecho" className="h2">
        {CHAMADAS_PARA_MEDICOS.fecho}
      </h2>
      <BotaoMontar lugar="fecho" />
    </section>
  );
}

/** `texto` (v03): a frase da janela, quando o pedido da página não é a montagem de quatro passos. */
export function JanelaSair({ texto }: { texto?: string } = {}) {
  const j = JANELA_SAIR;
  return (
    <dialog id="pm-sair" className="pm-sair" aria-labelledby="pm-sair-t">
      <button type="button" className="pm-sair-x" data-fecha aria-label="Fechar">
        <span aria-hidden>✕</span>
      </button>
      <p className="pm-sair-t" id="pm-sair-t">
        {j.titulo}
      </p>
      <p>{texto ?? j.texto}</p>
      <div className="pm-sair-acoes">
        <BotaoMontar lugar="janela-sair" />
        <button type="button" className="pm-volta" data-fecha>
          {j.sai}
        </button>
      </div>
    </dialog>
  );
}
