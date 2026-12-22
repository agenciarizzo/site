// As seções de autoridade da /para-medicos (dono, 2026-12-22), trazidas da /apresentacao para a linha
// dos bilhetes: onde a agência está + a carteira, as seis frentes, os clientes, quem faz, e o RizzoOS
// como ficha de loja de aplicativo. SSG, zero JS; textos e números em content/para-medicos-autoridade.ts.
// O mapa em 3D de lá (750 KB de script e quatro telas de rolagem) vira três quadros parados em duas cores.
import Link from "next/link";
import { RIZZOOS_PARA_MEDICOS } from "@/content/para-medicos";
import { CARTEIRA_NUMEROS, CLIENTES_AUTORIDADE, FICHA_RIZZOOS, FRENTES, FUNCOES_RIZZOOS, LOJA_RIZZOOS, ONDE_ESTA, QUEM_FAZ } from "@/content/para-medicos-autoridade";
import { BotaoMontar } from "../ParaMedicos";
import { Azulejo, Bilhete, Rota } from "./ParaMedicosV03";

function Cabeca({ id, s }: { id: string; s: { kicker: string; titulo: string; acento: string } }) {
  return (
    <>
      <p className="rot">{s.kicker}</p>
      <h2 id={id} className="h2">
        {s.titulo} <span className="leve">{s.acento}</span>
      </h2>
    </>
  );
}

/** Ticket amarelo: as três paradas (rua, eixo, país) e, depois do picote, os números da carteira. */
export function OndeEstaV03() {
  const c = CARTEIRA_NUMEROS;
  return (
    <Bilhete cor="ac">
      <section className="v3-sec" aria-labelledby="h-onde">
        <Rota />
        <Cabeca id="h-onde" s={ONDE_ESTA} />
        <ol className="v3-paradas">
          {ONDE_ESTA.paradas.map((p) => (
            <li key={p.img}>
              <img src={p.img} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
        <p className="v3-fontes">{ONDE_ESTA.fontes}</p>
      </section>
      <section className="v3-sec v3-picote" aria-labelledby="h-carteira">
        <Cabeca id="h-carteira" s={c} />
        <p className="v3-lede">{c.texto}</p>
        <ul className="v3-dados">
          {c.dados.map((d) => (
            <li key={d.t}>
              <b>{d.n}</b>
              <span>{d.t}</span>
              <small>{d.f}</small>
            </li>
          ))}
        </ul>
      </section>
    </Bilhete>
  );
}

export function FrentesV03() {
  return (
    <Bilhete cor="ca">
      <section className="v3-sec" aria-labelledby="h-frentes">
        <Cabeca id="h-frentes" s={FRENTES} />
        <ol className="v3-frentes">
          {FRENTES.itens.map((f, i) => (
            <li key={f.t}>
              <b aria-hidden>{String(i + 1).padStart(2, "0")}</b>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </li>
          ))}
        </ol>
      </section>
    </Bilhete>
  );
}

export function ClientesV03() {
  const c = CLIENTES_AUTORIDADE;
  return (
    <section className="v3-clientes" aria-labelledby="h-clientes">
      <Cabeca id="h-clientes" s={c} />
      <ul className="v3-logos">
        {c.logos.map((l) => (
          <li key={l.src}>
            <img src={l.src} alt={l.nome} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
      <p className="v3-nomes">{c.nomes}</p>
      <p className="pm-completo">
        <Link href="/clientes">
          {c.link} <span aria-hidden>→</span>
        </Link>
      </p>
    </section>
  );
}

export function QuemFazV03() {
  const q = QUEM_FAZ;
  return (
    <Bilhete cor="bc">
      <section className="v3-sec v3-quem" aria-labelledby="h-quem-faz">
        <div>
          <Cabeca id="h-quem-faz" s={q} />
          {q.textos.map((t) => (
            <p key={t} className="v3-lede">
              {t}
            </p>
          ))}
          <ul className="v3-fatos">
            {q.fatos.map((f) => (
              <li key={f.t}>
                <b>{f.t}</b>
                <span>{f.d}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure>
          <img src={q.foto.src} alt={q.foto.alt} width={q.foto.w} height={q.foto.h} loading="lazy" decoding="async" />
          <figcaption>{q.foto.legenda}</figcaption>
        </figure>
      </section>
    </Bilhete>
  );
}

/** Ticket 1 (chumbo com papel): o RizzoOS como ficha de loja: ícone, nome, botão, telas, "Sobre" e funções. */
export function RizzoosV03() {
  const l = LOJA_RIZZOOS;
  const r = RIZZOOS_PARA_MEDICOS;
  return (
    <Bilhete cor="cb">
      <Azulejo codigo="T01-CB" semente={1155} cols={20} rows={2} />
      <section className="v3-sec v3-loja" aria-labelledby="h-os">
        <header>
          <img src={l.icone} alt="Ícone do aplicativo RizzoOS" width={288} height={288} loading="lazy" decoding="async" />
          <div>
            <h2 id="h-os" className="h2">
              {l.nome}
            </h2>
            <p>
              <b>{l.autor}</b>
              <span>{l.resumo}</span>
            </p>
          </div>
          <ul>
            {FICHA_RIZZOOS.map((f) => (
              <li key={f.t}>
                <b>{f.b}</b>
                <span>{f.t}</span>
              </li>
            ))}
          </ul>
          <BotaoMontar lugar="rizzoos" />
        </header>
        <ol className="v3-telas" tabIndex={0} aria-label="Telas do RizzoOS">
          {r.telas.map((t) => (
            <li key={t.id}>
              <figure>
                <figcaption>
                  <strong>{t.titulo}</strong>
                  <span>{t.texto}</span>
                </figcaption>
                <img src={`/rizzoos/${t.id}-celular.webp`} alt={`${t.alt}, no celular`} width={600} height={1021} loading="lazy" decoding="async" />
              </figure>
            </li>
          ))}
        </ol>
        <p className="v3-fontes">{r.nota}</p>
        <h3 className="v3-loja-t">{l.sobre}</h3>
        <p className="v3-lede">
          {r.titulo} {r.texto}
        </p>
        <h3 className="v3-loja-t">{FUNCOES_RIZZOOS} funções</h3>
        <div className="v3-funcoes" role="group" tabIndex={0} aria-label="Funções do RizzoOS por assunto">
          {l.grupos.map((g) => (
            <div key={g.t}>
              <h4>{g.t}</h4>
              <ul>
                {g.f.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Bilhete>
  );
}
