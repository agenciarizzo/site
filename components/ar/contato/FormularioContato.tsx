// O formulário de contato (rizzo-os → docs/SITE_MANIFESTO_MAPA.md §53). Server
// component, zero JS: posta nativo em /api/contato, que devolve 303 pra
// `/contato#enviado` ou `#nao-enviado`. Os dois avisos moram aqui e só
// aparecem por `:target` (contato.css) — sem ilha, sem rota nova.
//
// Validação = a do próprio navegador (`required`, `type="email"`, `maxLength`),
// repetida no servidor. O campo `site` é a isca anti-robô: fora da tela, fora
// do Tab, fora do leitor de tela.
import Link from "next/link";
import { ROTA_PORTAO, ROTA_PRIVACIDADE, CTA_WHATSAPP_FALAR } from "@/lib/nav";

export function FormularioContato({ waText }: { waText: string }) {
  return (
    <div id="formulario" className="contato-form">
      <h2 id="h-form" className="contato-form-titulo">
        Prefere escrever?
      </h2>
      <p className="contato-form-apoio">Mande sua mensagem por aqui. A resposta chega no seu e-mail.</p>

      <div id="enviado" className="contato-aviso contato-aviso-ok" role="status">
        <b>Mensagem recebida.</b> Obrigado pelo contato. A resposta chega no e-mail que você informou. Se for urgente,{" "}
        <Link href={ROTA_PORTAO} data-wa={waText}>
          fale no WhatsApp
        </Link>
        .
      </div>
      <div id="nao-enviado" className="contato-aviso contato-aviso-erro" role="alert">
        <b>A mensagem não foi enviada.</b> Confira o nome, o e-mail e a mensagem e tente de novo, ou{" "}
        <Link href={ROTA_PORTAO} data-wa={waText}>
          fale no WhatsApp
        </Link>
        .
      </div>

      <form className="contato-campos" action="/api/contato" method="post">
        <input type="hidden" name="origem" value="/contato" />
        <div className="contato-isca" aria-hidden="true">
          <label>
            Não preencha
            <input type="text" name="site" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <label className="contato-campo">
          <span>Nome</span>
          <input type="text" name="nome" required maxLength={120} autoComplete="name" />
        </label>
        <label className="contato-campo">
          <span>E-mail</span>
          <input type="email" name="email" required maxLength={160} autoComplete="email" />
        </label>
        <label className="contato-campo">
          <span>
            Telefone <i>(opcional)</i>
          </span>
          <input type="tel" name="telefone" maxLength={40} autoComplete="tel" />
        </label>
        <label className="contato-campo">
          <span>
            Clínica ou empresa <i>(opcional)</i>
          </span>
          <input type="text" name="empresa" maxLength={160} autoComplete="organization" />
        </label>
        <label className="contato-campo contato-campo-largo">
          <span>Como podemos ajudar?</span>
          <textarea name="mensagem" required minLength={5} maxLength={4000} rows={5} />
        </label>

        <div className="contato-enviar">
          <button type="submit">
            Enviar mensagem <span aria-hidden>→</span>
          </button>
          <p>
            Usamos seus dados só para responder a este contato. Veja a{" "}
            <Link href={ROTA_PRIVACIDADE}>política de privacidade</Link>.
          </p>
        </div>
      </form>
      <p className="contato-form-ou">
        Ou, se preferir conversar agora:{" "}
        <Link href={ROTA_PORTAO} data-wa={waText}>
          {CTA_WHATSAPP_FALAR}
        </Link>
        .
      </p>
    </div>
  );
}
