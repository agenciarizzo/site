// O PEDIDO COMO PASSAGEM (dono, 2026-12-22; rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §11): três
// passos no canhoto do bilhete. Destino (os quatro serviços da peça) · Origem (especialidade,
// cidade e pra quem é) · Passageiro (contato e registro). Sai o cartão de embarque.
//
// Usa o MESMO script da montagem (montagem.inline.ts): os passos, a conferência e os eventos são os
// de lá, pelos mesmos `data-*`. Server component, zero "use client". Sem JS, os três grupos
// aparecem juntos e o envio funciona igual.
//
// E-mail e CRM ou CNPJ seguem no último passo porque a edge `proposta-entrada` do RizzoOS os exige:
// é pro e-mail que a proposta vai. Tirar daqui pede mudança lá antes.
import Link from "next/link";
import { ROTA_PRIVACIDADE } from "@/lib/nav";
import { MONTAGEM, UFS_MONTAGEM } from "@/content/para-medicos";
import { DESTINOS_V03, PASSAGEM_V03, ROTA_ENVIAR_V03, ROTA_PARA_MEDICOS_V03 } from "@/content/para-medicos-v03";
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

function Titulo({ passo }: { passo: { rotulo: string; pergunta: string } }) {
  return (
    <legend>
      <span className="v3-campo-rotulo">{passo.rotulo}</span> {passo.pergunta}
    </legend>
  );
}

export function Passagem() {
  const p = PASSAGEM_V03;
  const c = MONTAGEM.passos.contato;
  const r = MONTAGEM.passos.registro;
  return (
    <>
      <form id="pm-form" className="pm-form" method="post" action={ROTA_ENVIAR_V03} aria-label="Pedir proposta">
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
                    {i + 1}. {d.rotulo}
                  </span>
                </label>
                <div className="pm-niveis" role="group" aria-label={d.rotulo}>
                  {d.niveis.map((n, k) => (
                    <label key={n.id}>
                      <input type="radio" name={`nivel_${d.id}`} value={n.id} defaultChecked={k === 0} />
                      <span>{n.rotulo}</span>
                    </label>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <p className="pm-aviso pm-falta" data-falta hidden role="alert">
            {MONTAGEM.passos.blocos.falta}
          </p>
          <Navegar inicio />
        </fieldset>

        <fieldset data-passo="origem">
          <Titulo passo={p.origem} />
          <label className="pm-campo">
            <span>{p.origem.especialidade}</span>
            <input type="text" name="especialidade" autoComplete="off" required minLength={3} maxLength={80} />
          </label>
          <label className="pm-campo">
            <span>{p.origem.cidade}</span>
            <input type="text" name="cidade" autoComplete="off" required minLength={3} maxLength={80} />
          </label>
          <div className="v3-tipo" role="radiogroup" aria-label={p.origem.tipo}>
            {(["medico", "clinica"] as const).map((t) => (
              <label key={t} className="pm-bloco">
                <input type="radio" name="tipo" value={t} required />
                <span>{p.origem[t]}</span>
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
          <div data-so="medico">
            <div className="pm-dupla">
              <label className="pm-campo">
                <span>{r.crm}</span>
                <input type="text" name="crm" inputMode="numeric" pattern="[0-9.\- ]{1,10}" maxLength={10} autoComplete="off" />
              </label>
              <label className="pm-campo pm-uf">
                <span>{r.uf}</span>
                <select name="uf" defaultValue="">
                  <option value="" disabled>
                    UF
                  </option>
                  {UFS_MONTAGEM.map((uf) => (
                    <option key={uf} value={uf}>
                      {uf}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="pm-nota">{r.notaMedico}</p>
          </div>
          <div data-so="clinica">
            <label className="pm-campo">
              <span>{r.cnpj}</span>
              <input type="text" name="cnpj" inputMode="numeric" maxLength={18} autoComplete="off" placeholder="00.000.000/0000-00" />
            </label>
            <p className="pm-nota">{r.notaClinica}</p>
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
          <input type="hidden" name="pagina" value={ROTA_PARA_MEDICOS_V03} />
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
