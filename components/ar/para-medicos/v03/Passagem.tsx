// O PEDIDO COMO PASSAGEM (dono, 2026-12-22; rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §11): três
// passos no canhoto do bilhete. Destino (os quatro serviços da peça, só escolher) · Classe (como é
// cada serviço marcado, e pra quem é) · Passageiro (contato, especialidade e cidade). Sai o cartão de
// embarque. As opções moram no 2º passo pra lista do 1º ficar clara e o bilhete não crescer (dono, 22/12).
//
// Usa o MESMO script da montagem (montagem.inline.ts): os passos, a conferência e os eventos são os
// de lá, pelos mesmos `data-*`. Server component, zero "use client". Sem JS, os três grupos
// aparecem juntos e o envio funciona igual.
//
// Sem CRM nem CNPJ (dono, 2026-12-22: "o mais importante é telefone e e-mail. mais campo, menos
// conversão"): a edge `proposta-entrada` do RizzoOS os aceita vazios desde o mesmo dia.
import Link from "next/link";
import { ROTA_PRIVACIDADE } from "@/lib/nav";
import { MONTAGEM, ROTA_ENVIAR_PARA_MEDICOS, ROTA_PARA_MEDICOS } from "@/content/para-medicos";
import { DESTINOS_V03, PASSAGEM_V03 } from "@/content/para-medicos-v03";
import { MONTAGEM_CEDO_JS } from "../montagem.inline";
import { DESTINO_JS } from "./passagem.inline";

const CLIQUE = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

function Navegar({ inicio = false, fim = false }: { inicio?: boolean; fim?: boolean }) {
  return (
    <div className="pm-nav">
      {!inicio && (
        <button type="button" className="pm-volta" data-vai="volta">
          <span aria-hidden>←</span> {MONTAGEM.voltar}
        </button>
      )}
      {fim ? (
        <button type="submit" className="btn pm-enviar">
          {PASSAGEM_V03.enviar} <span aria-hidden>→</span>
        </button>
      ) : (
        <button type="button" className="btn" data-vai="segue">
          {MONTAGEM.continuar} <span aria-hidden>→</span>
        </button>
      )}
    </div>
  );
}

function Titulo({ passo }: { passo: { rotulo: string; pergunta: string; dica?: string } }) {
  return (
    <legend>
      <span className="v3-campo-rotulo">{passo.rotulo}</span> {passo.pergunta}
      {passo.dica && <small>{passo.dica}</small>}
    </legend>
  );
}

export function Passagem() {
  const p = PASSAGEM_V03;
  const c = MONTAGEM.passos.contato;
  return (
    <>
      <form id="pm-form" className="pm-form" method="post" action={ROTA_ENVIAR_PARA_MEDICOS} aria-label="Pedir proposta">
        <div className="pm-prog" aria-hidden>
          <span data-prog>Passo 1 de 3</span>
          <i>
            <b data-barra />
          </i>
        </div>
        <p id="nao-enviado" className="pm-aviso" role="alert">
          {MONTAGEM.erro}
        </p>
        <p id="muitas-tentativas" className="pm-aviso" role="alert">
          {MONTAGEM.muitas}
        </p>

        <fieldset data-passo="blocos">
          <Titulo passo={p.destino} />
          <ol className="pm-blocos v3-destinos">
            {DESTINOS_V03.map((d, i) => (
              <li key={d.id}>
                <label className="pm-bloco">
                  <input type="checkbox" name="bloco" value={d.id} data-rotulo={d.rotulo} />
                  <span>
                    <b>
                      {i + 1}. {d.rotulo}
                    </b>
                    <em aria-hidden>
                      <i>{p.destino.escolher}</i>
                      <i>{p.destino.escolhido}</i>
                    </em>
                  </span>
                </label>
              </li>
            ))}
          </ol>
          <p className="pm-aviso pm-falta" data-falta hidden role="alert">
            {MONTAGEM.passos.blocos.falta}
          </p>
          <Navegar inicio />
        </fieldset>

        {/* Só as opções dos serviços marcados aparecem (v03.css, `data-classe`); a primeira já vem escolhida. */}
        <fieldset data-passo="classe">
          <Titulo passo={p.classe} />
          {DESTINOS_V03.map((d) => (
            <div key={d.id} className="v3-classe" data-classe={d.id} role="radiogroup" aria-label={d.rotulo}>
              <b aria-hidden>{d.rotulo}</b>
              <div>
                {d.niveis.map((n, k) => (
                  <label key={n.id}>
                    <input type="radio" name={`nivel_${d.id}`} value={n.id} defaultChecked={k === 0} aria-label={n.rotulo} />
                    <span>{n.curto}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
          <div className="v3-tipo" role="radiogroup" aria-label={p.classe.tipo}>
            {(["medico", "clinica"] as const).map((t) => (
              <label key={t} className="pm-bloco">
                <input type="radio" name="tipo" value={t} required />
                <span>{p.classe[t]}</span>
              </label>
            ))}
          </div>
          <Navegar />
        </fieldset>

        <fieldset data-passo="passageiro">
          <Titulo passo={p.passageiro} />
          <label className="pm-campo">
            <span>{c.nome}</span>
            <input type="text" name="nome" autoComplete="name" required minLength={3} maxLength={120} />
          </label>
          <label className="pm-campo">
            <span>{c.whatsapp}</span>
            <input type="tel" name="whatsapp" inputMode="tel" autoComplete="tel-national" required minLength={10} maxLength={20} placeholder="(00) 90000-0000" />
          </label>
          <label className="pm-campo">
            <span>{c.email}</span>
            <input type="email" name="email" autoComplete="email" required maxLength={160} />
          </label>
          <div className="v3-origem">
            <label className="pm-campo">
              <span>{p.origem.especialidade}</span>
              <input type="text" name="especialidade" autoComplete="off" required minLength={3} maxLength={80} />
            </label>
            <label className="pm-campo">
              <span>{p.origem.cidade}</span>
              <input type="text" name="cidade" autoComplete="off" required minLength={3} maxLength={80} />
            </label>
          </div>
          <label className="pm-noticias">
            <input type="checkbox" name="aceita_noticias" value="sim" />
            <span>{MONTAGEM.noticias}</span>
          </label>
          {/* A isca anti-robô (a mesma da montagem): fora da tela e fora do teclado. */}
          <div className="pm-isca" aria-hidden="true">
            <label>
              Site
              <input type="text" name="site" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <input type="hidden" name="pagina" value={ROTA_PARA_MEDICOS} />
          {CLIQUE.map((k) => (
            <input key={k} type="hidden" name={k} />
          ))}
          <Navegar fim />
          <p className="pm-privacidade">
            {MONTAGEM.privacidade} <Link href={ROTA_PRIVACIDADE}>{MONTAGEM.privacidadeLink}</Link>.
          </p>
        </fieldset>
      </form>
      {/* Antes da 1ª pintura: só o passo 1 à vista (o porquê está em Montagem.tsx) e os itens da peça já marcados. */}
      <script dangerouslySetInnerHTML={{ __html: MONTAGEM_CEDO_JS + DESTINO_JS }} />
    </>
  );
}
