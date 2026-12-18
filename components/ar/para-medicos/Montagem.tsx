// A MONTAGEM DA PROPOSTA — o formulário que mora no herói da /para-medicos (o gesto
// do site da ON; rizzo-os → docs/AR_LANDING_CAMPANHA_MAPA.md §7 e
// PORTA_PROPOSTA_AR_MAPA §1.4). Server component, zero "use client".
//
// Quatro passos, na ordem do Typeform de 2022 (jOxhqcjt): 1 · clínica ou médico ·
// 2 · o contato · 3 · o registro (CRM + UF ou CNPJ: a edge `proposta-entrada` exige,
// decisão D9 do dono em 13/12) · 4 · os serviços (os blocos do funil).
//
// É um `<form>` nativo que posta em /para-medicos/enviar. Sem JS, os 4 grupos
// aparecem juntos e o envio funciona igual; com JS (montagem.inline.ts) vira um
// passo por vez. Os nomes dos campos são os que a rota do servidor lê.
import Link from "next/link";
import { ROTA_PRIVACIDADE } from "@/lib/nav";
import { MONTAGEM_CEDO_JS } from "./montagem.inline";
import {
  BLOCOS_MONTAGEM,
  MONTAGEM,
  ROTA_ENVIAR_PARA_MEDICOS,
  ROTA_PARA_MEDICOS,
  UFS_MONTAGEM,
} from "@/content/para-medicos";

const CLIQUE = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

function Navegar({ fim = false }: { fim?: boolean }) {
  return (
    <div className="pm-nav">
      <button type="button" className="pm-volta" data-vai="volta">
        <span aria-hidden>←</span> {MONTAGEM.voltar}
      </button>
      {fim ? (
        <button type="submit" className="btn pm-enviar">
          {MONTAGEM.enviar} <span aria-hidden>→</span>
        </button>
      ) : (
        <button type="button" className="btn" data-vai="segue">
          {MONTAGEM.continuar} <span aria-hidden>→</span>
        </button>
      )}
    </div>
  );
}

export function Montagem() {
  const p = MONTAGEM.passos;
  return (
    <>
    <form id="pm-form" className="pm-form" method="post" action={ROTA_ENVIAR_PARA_MEDICOS} aria-label="Montar proposta">
      <div className="pm-prog" aria-hidden>
        <span data-prog>Passo 1 de 4</span>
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

      <fieldset data-passo="tipo">
        <legend>{p.tipo.pergunta}</legend>
        <div className="pm-opcoes">
          <label className="pm-opcao">
            <input type="radio" name="tipo" value="medico" required />
            <span>{p.tipo.medico}</span>
          </label>
          <label className="pm-opcao">
            <input type="radio" name="tipo" value="clinica" />
            <span>{p.tipo.clinica}</span>
          </label>
        </div>
      </fieldset>

      <fieldset data-passo="contato">
        <legend>{p.contato.pergunta}</legend>
        <label className="pm-campo">
          <span>{p.contato.nome}</span>
          <input type="text" name="nome" autoComplete="name" required minLength={3} maxLength={120} />
        </label>
        <label className="pm-campo">
          <span>{p.contato.whatsapp}</span>
          <input type="tel" name="whatsapp" inputMode="tel" autoComplete="tel-national" required minLength={10} maxLength={20} placeholder="(00) 90000-0000" />
        </label>
        <label className="pm-campo">
          <span>{p.contato.email}</span>
          <input type="email" name="email" autoComplete="email" required maxLength={160} />
        </label>
        <Navegar />
      </fieldset>

      <fieldset data-passo="registro">
        <legend className="pm-so-leitor">Confirmação</legend>
        <div data-so="medico">
          <p className="pm-pergunta">{p.registro.perguntaMedico}</p>
          <div className="pm-dupla">
            <label className="pm-campo">
              <span>{p.registro.crm}</span>
              <input type="text" name="crm" inputMode="numeric" pattern="[0-9.\- ]{1,10}" maxLength={10} autoComplete="off" />
            </label>
            <label className="pm-campo pm-uf">
              <span>{p.registro.uf}</span>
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
          <p className="pm-nota">{p.registro.notaMedico}</p>
        </div>
        <div data-so="clinica">
          <p className="pm-pergunta">{p.registro.perguntaClinica}</p>
          <label className="pm-campo">
            <span>{p.registro.cnpj}</span>
            <input type="text" name="cnpj" inputMode="numeric" maxLength={18} autoComplete="off" placeholder="00.000.000/0000-00" />
          </label>
          <p className="pm-nota">{p.registro.notaClinica}</p>
        </div>
        <Navegar />
      </fieldset>

      <fieldset data-passo="blocos">
        <legend>{p.blocos.pergunta}</legend>
        <p className="pm-nota">{p.blocos.nota}</p>
        <ul className="pm-blocos">
          {BLOCOS_MONTAGEM.map((b) => (
            <li key={b.id}>
              <label className="pm-bloco">
                <input type="checkbox" name="bloco" value={b.id} />
                <span>{b.rotulo}</span>
              </label>
              {b.niveis && (
                <div className="pm-niveis" role="group" aria-label={b.rotulo}>
                  {b.niveis.map((n, i) => (
                    <label key={n.id}>
                      <input type="radio" name={`nivel_${b.id}`} value={n.id} defaultChecked={i === 0} />
                      <span>{n.rotulo}</span>
                    </label>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
        <p className="pm-aviso pm-falta" data-falta hidden role="alert">
          {p.blocos.falta}
        </p>
        <label className="pm-noticias">
          <input type="checkbox" name="aceita_noticias" value="sim" />
          <span>{MONTAGEM.noticias}</span>
        </label>
        {/* A isca anti-robô (a mesma do /contato): fora da tela e fora do teclado. */}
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
    {/* O formulário nasce JÁ no passo 1 (antes da 1ª pintura), e não inteiro pra encolher depois: o script da montagem
        roda no fim da página e, até lá, os 4 grupos empurravam a página e depois sumiam (salto de layout de 0,4 a 0,99
        no Lighthouse, rizzo-os → AR_LANDING_CAMPANHA_MAPA §9.4). Sem JS, nada disto roda e o formulário segue inteiro. */}
    <script dangerouslySetInnerHTML={{ __html: MONTAGEM_CEDO_JS }} />
    </>
  );
}
