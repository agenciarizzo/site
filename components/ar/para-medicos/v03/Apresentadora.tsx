// A apresentadora da /para-medicos (dono, 2026-12-25). Server component, zero JS: os bilhetes na mão aparecem
// pelo `:has(input:checked)` do formulário, no apresentadora.css, e já nascem certos pra quem chega com
// `?servicos=` da peça. No computador o formulário está ao lado e a mão aponta pra ele; no celular ela
// segura o bilhete que leva ao formulário, medido como `montar_click` (lugar `apresentadora`).
import { ANCORA_MONTAR } from "@/content/para-medicos";
import { APRESENTADORA_V03, DESTINOS_V03 } from "@/content/para-medicos-v03";

const PASTA = "/para-medicos/apresentadora";

function Foto({ pose, alt }: { pose: "convida" | "sorri"; alt: string }) {
  return (
    <picture className="v3-ela-foto">
      <source media="(max-width: 900px)" srcSet={`${PASTA}/${pose}-celular.webp`} width={400} height={346} />
      <img src={`${PASTA}/${pose}.webp`} width={682} height={1256} alt={alt} decoding="async" />
    </picture>
  );
}

export function Apresentadora() {
  const a = APRESENTADORA_V03;
  const mao = a.mao.map((id) => {
    const d = DESTINOS_V03.find((x) => x.id === id);
    if (!d) throw new Error(`[para-medicos/v03] serviço "${id}" na mão da apresentadora não existe no menu`);
    return d;
  });
  if (mao.length !== DESTINOS_V03.length) throw new Error("[para-medicos/v03] todo serviço do menu precisa de um bilhete na mão da apresentadora");
  return (
    <div className="v3-ela">
      <Foto pose="convida" alt={a.alt} />
      <ul className="v3-mao" aria-hidden>
        {mao.map((d) => (
          <li key={d.id} data-mao={d.id}>
            {d.rotulo}
          </li>
        ))}
      </ul>
      <a className="v3-ela-bilhete" href={`#${ANCORA_MONTAR}`} data-cta="montar" data-lugar="apresentadora">
        {a.bilhete} <span aria-hidden>↓</span>
      </a>
    </div>
  );
}

/** No cartão de embarque: sorrindo. */
export function ApresentadoraFim() {
  return (
    <div className="v3-ela v3-ela-fim">
      <Foto pose="sorri" alt={APRESENTADORA_V03.altFim} />
    </div>
  );
}
