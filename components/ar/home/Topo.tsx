// 0 · TOPO FIXO (pílula) + MENU — "AR Home Diagonal", bloco 0 do README.
//
// Dois estados, e o segundo é a assinatura do desenho: colado no alto a barra é
// transparente e larga; passados 40px de rolagem ela vira uma PÍLULA de papel
// centrada a 16px do topo, com sombra e filete. Quem vira a chave é o motor de
// scroll (`data-rolou`); a transição é toda CSS.
//
// A TINTA segue a seção que passa por baixo (`data-tinta`, escrito pelo motor a
// partir do `data-topo` de cada `<section>`): sobre fundo escuro o logo e os
// contornos ficam claros.
//
// AS DUAS PORTAS (de novo desde 2026-12-03, dono): a pílula amarela, o item
// amarelo do menu e o botão da barra do polegar são a proposta do app
// (`PortaProposta`, `data-cta="proposta"`); o WhatsApp do Mateus é o ícone
// redondo, por `ROTA_PORTAO` (`/whatsapp`) com o texto da página no `data-wa`.
// Nas rotas de `ROTAS_SO_WHATSAPP` (D12) tudo isso volta a ser WhatsApp. O
// protótipo linka `wa.me` direto em 3 lugares; aqui não existe nenhum — o
// portão anti-robô é regra da casa, não do Design.
//
// O MENU é `<details>` nativo (zero JS) com o painel desenhado como o overlay do
// protótipo. O protótipo abre 5 links; a casa exige que TODA rota seja alcançável
// de TODA página (`scripts/checar-navegacao.mjs`), então o painel ganhou as
// colunas de cartas, cidades e especialidades. É o mesmo desenho com o
// inventário certo — silêncio aqui seria página órfã no ar.
import Image from "next/image";
import Link from "next/link";
import { ROTA_PORTAO, ROTAS_SO_WHATSAPP } from "@/lib/nav";
import { PortaProposta } from "@/components/PortaProposta";
import { IconeWhats } from "@/components/athos/IconeWhats";
import { IconesSociais } from "@/components/athos/IconesSociais";
import { CARTAS_MIDIA, CARTAS_SEGMENTO } from "@/content/cartas";
import { CIDADES } from "@/content/cidades";
import { COMBOS } from "@/content/combos";
import { ESPECIALIDADES_HOME } from "@/content/home";

/**
 * `rota`: qual página está aberta, pra marcar o item certo. Era fixo em "Home",
 * então /clientes, /portfolio, /whatsapp e as 3 praças anunciavam ao leitor de
 * tela que a página atual era a inicial. Sem `rota`, nada é marcado — mentir é
 * pior que calar.
 */
export function Topo({ waText, rota }: { waText: string; rota?: string }) {
  const atual = (r: string) => (rota === r ? "page" : undefined);
  // Rotas só WhatsApp (D12, `ROTAS_SO_WHATSAPP`): o item de proposta do menu não
  // é renderizado. Sem `rota`, ou com rota fora da lista, ele aparece.
  const soWhats = rota !== undefined && ROTAS_SO_WHATSAPP.includes(rota);
  return (
    <header className="topo" data-tinta="escuro">
      <Link className="topo-logo" href="/" aria-label="Agência Rizzo, página inicial">
        <Image className="logo-escuro" src="/logo_horizontal.png" alt="Agência Rizzo, marketing médico digital" width={176} height={35} priority />
        <Image className="logo-claro" src="/logo_fundo_escuro_horizontal.png" alt="Agência Rizzo, marketing médico digital" width={176} height={24} style={{ height: 24, width: "auto" }} />
      </Link>

      <div className="topo-acoes">
        {/* Redes da agência (seo-manutencao §K-1): na barra a partir de 600px; no
            telefone não cabem ao lado do WhatsApp e do Menu e moram no painel. */}
        <IconesSociais className="topo-redes" />
        {/* Na barra (dono, 2026-12-03): a pílula amarela é a proposta e o WhatsApp
            vira o ícone redondo, sempre pelo portão. Nas rotas só WhatsApp (D12)
            a pílula volta a ser o WhatsApp e o ícone sai. */}
        {soWhats ? (
          <Link className="topo-cta" href={ROTA_PORTAO} data-wa={waText}>
            WhatsApp <span aria-hidden>→</span>
          </Link>
        ) : (
          <>
            <PortaProposta className="topo-cta" />
            <Link className="topo-zap" href={ROTA_PORTAO} data-wa={waText} aria-label="Falar no WhatsApp">
              <span className="zap">
                <IconeWhats />
              </span>
            </Link>
          </>
        )}

        {/* HOTFIX (produção travada): era um `<details>` cujo painel tapava o
            próprio `<summary>` — medido: `elementFromPoint` no botão devolvia
            `NAV.menu-nav`, então NÃO HAVIA como fechar o menu sem recarregar a
            página, em 1440 e em 390. `<details>` só aceita UM `<summary>`, e o
            cliente pediu botão de fechar; o caixote de seleção aceita quantos
            rótulos quiserem, todos sem JS. Agora fecham o menu: o ✕ do painel,
            o véu e o próprio botão "Menu". */}
        <input type="checkbox" id="dg-menu" className="menu-check" />
        <label className="menu-abre" htmlFor="dg-menu">
          Menu
        </label>
        <div className="menu-painel">
          <label className="menu-veu" htmlFor="dg-menu" aria-label="Fechar menu" />
          <nav className="menu-nav" aria-label="Menu principal">
            <label className="menu-fecha" htmlFor="dg-menu" aria-label="Fechar menu">
              <span aria-hidden>✕</span>
            </label>
              <div className="menu-grandes">
                <Link className="menu-pill" href="/" aria-current={atual("/")}>
                  Home
                </Link>
                <Link href="/marketing-medico" aria-current={atual("/marketing-medico")}>
                  Marketing médico
                </Link>
                <Link href="/clientes" aria-current={atual("/clientes")}>
                  Clientes atendidos
                </Link>
                <Link href="/portfolio" aria-current={atual("/portfolio")}>
                  Portfólio
                </Link>
                <Link href="/rizzoos" aria-current={atual("/rizzoos")}>
                  RizzoOS
                </Link>
                {/* O Blog (as notícias do dia) estava só no rodapé e o dono o deu por
                    sumido (2026-11-30): entra no menu, depois do RizzoOS. */}
                <Link href="/blog" aria-current={atual("/blog")}>
                  Blog
                </Link>
                <Link href="/sobre" aria-current={atual("/sobre")}>
                  Sobre
                </Link>
                <Link href="/contato" aria-current={atual("/contato")}>
                  Contato
                </Link>
                {/* O item amarelo é a proposta (dono, 2026-12-03); o WhatsApp vira
                    item comum. Nas rotas só WhatsApp (D12), o amarelo é ele. */}
                {soWhats ? (
                  <Link className="amarelo" href={ROTA_PORTAO} data-wa={waText}>
                    Falar no WhatsApp →
                  </Link>
                ) : (
                  <>
                    <Link href={ROTA_PORTAO} data-wa={waText}>
                      Falar no WhatsApp
                    </Link>
                    <PortaProposta className="amarelo" />
                  </>
                )}
                <IconesSociais className="menu-redes" />
              </div>
              {/* Achado #1 (§44.24): os 40 links da parede única estouravam o
                  painel — em cascata, estilo UOL: coluna 1 lista as SEÇÕES,
                  coluna 2 mostra só o conteúdo da seção marcada. Caixote de
                  rádio (zero JS): a 1ª seção nasce marcada, então o painel
                  nunca abre vazio, e toda rota segue alcançável clicando pelas
                  5 seções — nada saiu do inventário, só passou a caber. */}
              <div className="menu-listas">
                <input type="radio" name="menu-grupo" id="mg-frentes" className="menu-grupo-radio" defaultChecked />
                <input type="radio" name="menu-grupo" id="mg-quem" className="menu-grupo-radio" />
                <input type="radio" name="menu-grupo" id="mg-cidades" className="menu-grupo-radio" />
                <input type="radio" name="menu-grupo" id="mg-esp" className="menu-grupo-radio" />
                <input type="radio" name="menu-grupo" id="mg-casa" className="menu-grupo-radio" />

                <div className="menu-grupos-col">
                  <label htmlFor="mg-frentes">Frentes</label>
                  <label htmlFor="mg-quem">Quem atendemos</label>
                  <label htmlFor="mg-cidades">Cidades</label>
                  <label htmlFor="mg-esp">Especialidades</label>
                  <label htmlFor="mg-casa">A casa</label>
                </div>

                <div className="menu-conteudo-col">
                  <ul className="menu-grupo-painel" data-grupo="frentes">
                    {CARTAS_MIDIA.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/cartas/${c.slug}`}>{c.titulo}</Link>
                      </li>
                    ))}
                  </ul>
                  <ul className="menu-grupo-painel" data-grupo="quem">
                    {CARTAS_SEGMENTO.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/cartas/${c.slug}`}>{c.titulo}</Link>
                      </li>
                    ))}
                    <li>
                      <Link href="/cartas/como-escolher-agencia-de-marketing-medico">Como escolher uma agência</Link>
                    </li>
                  </ul>
                  <ul className="menu-grupo-painel menu-grupo-painel-duas" data-grupo="cidades">
                    {CIDADES.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/${c.slug}`}>{c.cidade}</Link>
                      </li>
                    ))}
                    {COMBOS.map((c) => (
                      <li key={c.rota}>
                        <Link href={c.rota}>
                          {c.especialidade.charAt(0).toUpperCase() + c.especialidade.slice(1)} em {c.cidade}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <ul className="menu-grupo-painel menu-grupo-painel-duas" data-grupo="esp">
                    {ESPECIALIDADES_HOME.map((e) => (
                      <li key={e.href}>
                        <Link href={e.href}>{e.nome}</Link>
                      </li>
                    ))}
                  </ul>
                  <ul className="menu-grupo-painel" data-grupo="casa">
                    <li>
                      <Link href="/politica-privacidade">Política de privacidade</Link>
                    </li>
                    <li>
                      {/* Com o `data-wa` da página, como as outras portas deste
                          componente: sem ele o `GuardaOrigem` não guardava nada, o
                          portão abria com o `WA_PADRAO` ("…a minha clínica") e o
                          clique saía do relatório por página (regra 4). */}
                      <Link href={ROTA_PORTAO} data-wa={waText}>
                        Falar no WhatsApp
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
          </nav>
        </div>
      </div>

      {/* A barra do polegar — só no celular (ver `app/home-diagonal.css`).
          A classe é `polegar`: `barra` é a barra do gráfico dos cases. */}
      <div className="polegar">
        {soWhats ? (
          <Link className="btn" href={ROTA_PORTAO} data-wa={waText}>
            Falar no WhatsApp <span aria-hidden>→</span>
          </Link>
        ) : (
          <>
            {/* Como na barra do topo: o WhatsApp em ícone, a proposta em botão. */}
            <Link className="topo-zap" href={ROTA_PORTAO} data-wa={waText} aria-label="Falar no WhatsApp">
              <span className="zap">
                <IconeWhats />
              </span>
            </Link>
            <PortaProposta className="btn" />
          </>
        )}
      </div>
    </header>
  );
}
