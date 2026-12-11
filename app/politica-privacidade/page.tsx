// Política de privacidade + termos de uso.
//
// Página FACTUAL: descreve exatamente o que este site coleta hoje — GA4, Meta Pixel, UET
// do Microsoft Advertising (Bing), o evento de clique no WhatsApp, os identificadores de
// clique de anúncio guardados no `localStorage` (ver components/Medicao.tsx, que é a fonte
// da verdade do que roda) e, desde 2026-09-20, a sigla do estado do visitante lida do
// header da Vercel (app/api/geo/route.ts — o cliente autorizou a geolocalização; [H-08]
// do redesenho).
// Se a medição mudar, esta página muda no MESMO PR — política que descreve o site errado
// é pior que não ter política.
//
// As duas URLs jurídicas do site antigo (`/agencia-marketing-medico-digital/
// politica-de-privacidade` e `/termos-uso`) fazem 301 pra cá — mandar link de
// privacidade pra home é enganoso, e era o que estava acontecendo desde o cutover.
import type { Metadata } from "next";
import Link from "next/link";
import { MenuTopo, FooterMapa, Band } from "@/components/athos/Athos";
import { panoPrivacidade } from "@/lib/athos/panos";
import { ENDERECO, CNPJ, WHATS_LABEL, GA4_ID, META_PIXEL_ID, BING_UET_ID, SITE_URL } from "@/lib/site";
import { ROTA_PORTAO } from "@/lib/nav";
import { ogDaRota } from "@/lib/og-rota";
import { FORMULARIO_ATIVO } from "@/lib/contato";

export const metadata: Metadata = {
  title: "Política de privacidade e termos de uso",
  description:
    "O que o site da Agência Rizzo coleta, para quê, com quem compartilha e como você pede acesso ou exclusão. Inclui os termos de uso do site.",
  alternates: { canonical: "/politica-privacidade" },
  openGraph: ogDaRota("/politica-privacidade"),
};

const WA = "Olá! Tenho uma dúvida sobre privacidade e dados no site da agência.";
const ATUALIZADO = "29 de novembro de 2026";

export default function PrivacidadePage() {
  const faixa = panoPrivacidade();
  return (
    <>
      <MenuTopo atual="/politica-privacidade" waText={WA} />

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="kicker">Privacidade e termos · atualizado em {ATUALIZADO}</div>
            <h1 className="display">
              Privacidade
              <br />
              <span className="acento">e termos de uso.</span>
            </h1>
            <p className="lede">
              {FORMULARIO_ATIVO
                ? "Este site não tem cadastro nem login. O único lugar onde pedimos seu nome e seu e-mail é o formulário de contato, e só se você decidir usá-lo. Fora dele, o que existe é medição de audiência e de anúncio."
                : "Este site não tem formulário, cadastro nem login: não pedimos seu nome, seu e-mail nem seu telefone. O que existe é medição de audiência e de anúncio."}{" "}
              E é isso que esta página descreve, item por item, sem generalidade.
            </p>
          </div>
        </section>

        <Band html={faixa} carta />

        <article className="corpo prosa legal">
          <div className="wrap">
            <h2 className="sec">Quem é o responsável pelos dados</h2>
            <p>
              A <b>Agência Rizzo Marketing Médico Digital</b>, CNPJ {CNPJ}, com endereço em {ENDERECO}, é a
              controladora dos dados tratados neste site, nos termos da Lei Geral de Proteção de Dados (Lei
              13.709/2018).
            </p>
            <p>
              Canal para qualquer pedido sobre dados (acesso, correção, exclusão ou dúvida):{" "}
              <Link href={ROTA_PORTAO} data-wa={WA}>WhatsApp {WHATS_LABEL}</Link>, ou por correspondência ao endereço acima. Respondemos no
              prazo da lei.
            </p>

            <h2 className="sec">O que este site coleta</h2>
            <p>
              {FORMULARIO_ATIVO
                ? "Fora do formulário de contato (descrito mais abaixo, em seção própria), o que roda é o seguinte, e apenas o seguinte:"
                : "Nada é coletado por meio de formulário, porque não existe formulário. O que roda é o seguinte, e apenas o seguinte:"}
            </p>

            <h3 className="legal-h3">1 · Google Analytics 4 ({GA4_ID})</h3>
            <p>
              Mede audiência: páginas visitadas, tempo na página, de onde você veio (busca, anúncio, rede social ou
              link direto), tipo de dispositivo e navegador, e localização aproximada derivada do endereço IP (cidade,
              não endereço). O Google usa cookies próprios para isso e é operador desse tratamento.
            </p>

            <h3 className="legal-h3">2 · Meta Pixel ({META_PIXEL_ID})</h3>
            <p>
              Mede o resultado dos anúncios que veiculamos no Instagram e no Facebook: registra que a página foi aberta
              e que o botão de WhatsApp foi clicado. A Meta usa cookies próprios e é operadora desse tratamento.
            </p>

            <h3 className="legal-h3">3 · Microsoft UET ({BING_UET_ID})</h3>
            <p>
              Mede o resultado dos anúncios que veiculamos na busca da Microsoft (Bing): registra que a página foi
              aberta e que os botões de conversa foram clicados. A Microsoft usa cookies próprios e é operadora desse
              tratamento.
            </p>

            <h3 className="legal-h3">4 · Os eventos de clique nos botões de conversa</h3>
            <p>
              Quando você clica em um botão de WhatsApp, registramos o clique, a página em que ele aconteceu, em que
              parte dela fica o botão (topo, barra fixa do celular, menu, primeira tela, corpo ou rodapé) e o destino,
              não o conteúdo da conversa, que acontece fora do site. O caminho tem dois passos e cada um
              gera o seu evento: o botão leva a uma tela de confirmação (<Link href="/whatsapp">a tela de conversa</Link>
              ), e é no botão de dentro dela que a conversa abre de fato.
            </p>

            <h3 className="legal-h3">5 · Identificadores de clique de anúncio no seu navegador</h3>
            <p>
              Se você chegou por um anúncio, o endereço traz um identificador desse clique. Guardamos esse valor no{" "}
              <i>localStorage</i> do seu próprio navegador, com o prefixo <code>ar_</code>, junto do horário:{" "}
              <code>ar_gclid</code>, <code>ar_gbraid</code>, <code>ar_wbraid</code> (Google Ads),{" "}
              <code>ar_fbclid</code> (Meta) e <code>ar_msclkid</code> (Microsoft Advertising), mais os respectivos{" "}
              <code>_ts</code>. Se o endereço trouxer a identificação da campanha (os parâmetros <code>utm_</code>),
              ela fica junto, em <code>ar_utm</code>. Serve para uma coisa só: saber qual anúncio ou campanha trouxe a
              conversa quando você clica no WhatsApp, inclusive se isso acontecer numa visita posterior. Não é cookie, fica no seu aparelho e você pode apagar a qualquer
              momento limpando os dados do site no navegador.
            </p>
            <p>
              Para a conversa chegar com um código curto (veja "Quando você clica no WhatsApp"), guardamos também, em{" "}
              <code>ar_origem_v2</code>, por onde você chegou (anúncio, Instagram, Google Maps ou o próprio site), a
              página de chegada, um número aleatório que identifica a visita e, depois do clique no WhatsApp, o código
              curto. Vale por 90 dias. Se você recusou os cookies no aviso, nada é guardado aqui.
            </p>

            <h3 className="legal-h3">6 · O texto que abre a conversa</h3>
            <p>
              Cada página tem uma frase própria para abrir o WhatsApp. É o que nos diz de onde você veio. Quando você
              clica no botão, ficam guardados no <i>sessionStorage</i> do seu navegador a frase (<code>ar_wa_texto</code>
              ) e o endereço da página em que você clicou (<code>ar_wa_pagina</code>), para que a tela de confirmação
              abra a conversa certa e para sabermos qual página gerou o contato. É armazenamento de sessão: some quando
              você fecha a aba.
            </p>

            <h3 className="legal-h3">7 · Registros técnicos da hospedagem</h3>
            <p>
              O site é hospedado na Vercel, que mantém registros técnicos de acesso (endereço IP, identificação do
              navegador, endereço solicitado e horário) para segurança, prevenção de abuso e diagnóstico de falhas.
            </p>

            <h3 className="legal-h3">8 · O estado de onde você acessa</h3>
            <p>
              Nas páginas de clientes e de portfólio, o site pergunta à própria hospedagem em que <b>estado</b> do
              Brasil você está. A Vercel deduz isso do endereço IP da conexão e devolve só a sigla (por exemplo,{" "}
              <code>GO</code>). Serve para mostrar primeiro as marcas e as peças perto de você. A sigla fica no{" "}
              <i>sessionStorage</i> do seu navegador (<code>ar_uf</code>) enquanto a aba está aberta e some quando
              você a fecha. Não é cidade, não é endereço, não é enviada a nenhum outro serviço e não é guardada por
              nós. Fora do Brasil, ou quando a hospedagem não sabe, nada muda na página.
            </p>

            <h3 className="legal-h3">9 · A sua escolha sobre cookies</h3>
            <p>
              Na primeira visita, uma faixa no pé da tela pergunta se você aceita os cookies de medição e de anúncio.
              A resposta fica num cookie nosso, <code>ar_consent</code>, que guarda só a escolha (aceitou ou recusou)
              por até 12 meses. Ele vale em todo o domínio <code>agenciarizzo.com.br</code>: a mesma escolha serve
              para este site e para o nosso aplicativo (<code>app.agenciarizzo.com.br</code>), e você não
              precisa responder duas vezes.
            </p>

            <p>
              A medição descrita nos itens 1 a 5 <b>só roda no site publicado</b>, e o mesmo vale para a faixa do
              item 9. Ambientes de desenvolvimento e de pré-visualização não medem nada. O item 6 não é medição: existe para a conversa abrir com o assunto
              certo, e vale em qualquer ambiente. O item 8 também não é medição: só ordena o que você já ia ver.
            </p>

            <h2 className="sec">O que este site NÃO coleta</h2>
            <ul className="crencas">
              <li>
                <b>Nenhum dado de saúde.</b> Não há formulário de sintoma, questionário, anamnese, agendamento nem
                upload de exame. Se você quiser falar da sua saúde, isso acontece na consulta com o seu médico, não
                aqui.
              </li>
              <li>
                <b>Nenhum cadastro.</b> Não existe conta, senha, área logada, newsletter ou pedido de orçamento
                automático.
              </li>
              <li>
                <b>Nenhum pagamento.</b> O site não processa cartão, PIX ou boleto, e não pede dado bancário em
                nenhuma hipótese.
              </li>
            </ul>

            <h2 className="sec">Quando você clica no WhatsApp</h2>
            <p>
              Antes de abrir a conversa aparece uma tela pedindo que você confirme que é uma pessoa. Ela existe para
              proteger o atendimento de mensagens automáticas. Não há desafio, não há captcha e nenhum serviço de
              terceiros recebe dado seu nesse passo: é um clique de confirmação.
            </p>
            <p>
              O clique abre uma conversa no WhatsApp com um texto já escrito, que indica de qual página você veio. Na
              última linha, sozinho, vai um código curto, que nos diz por onde você chegou: algo como{" "}
              <code>(ref: K7M4)</code>. Para criar esse código, o clique envia ao nosso sistema de atendimento a origem
              guardada no item 5 (e, se você veio de um anúncio do Google, o identificador desse clique, que fica do
              nosso lado e não vai na mensagem). Se você recusou os cookies no aviso, nada é enviado e o texto diz só
              que você veio pelo site. Você vê esse texto antes de enviar e pode apagar a linha, se preferir. A partir daí a conversa acontece dentro do WhatsApp, sob a política de privacidade da Meta, e o que você
              escrever ali fica no nosso histórico de atendimento pelo tempo em que a relação comercial exigir. Você
              pode pedir a exclusão desse histórico pelo mesmo canal.
            </p>

            {FORMULARIO_ATIVO && (
              <>
            <h2 className="sec">Quando você usa o formulário de contato</h2>
            <p>
              O formulário da página de contato pede nome, e-mail e a sua mensagem; telefone e nome da clínica ou da
              empresa são opcionais. Ao enviar, esses dados viram um e-mail para a nossa equipe comercial, que responde
              por e-mail. O envio passa pela Resend, o serviço que entrega os e-mails da agência. Nada disso alimenta
              lista de envio, newsletter ou anúncio: é usado só para responder ao seu contato e, se a conversa seguir,
              para a proposta. A mensagem fica na nossa caixa de e-mail pelo tempo em que a relação comercial exigir,
              e você pode pedir a exclusão pelo canal indicado no início desta página. Não escreva dado de saúde no
              formulário.
            </p>
              </>
            )}

            <h2 className="sec">Por que tratamos esses dados</h2>
            <p>
              Medição de audiência e de anúncio, para entender quais conteúdos são úteis e para não gastar verba de
              publicidade no escuro. A base legal é o <b>legítimo interesse</b> (art. 7º, IX, da LGPD), limitado ao
              mínimo necessário: nada disso é usado para criar perfil de saúde, para decisão automatizada sobre você ou
              para revenda. Quando você inicia uma conversa{FORMULARIO_ATIVO ? " ou envia o formulário" : ""}, passamos a tratar seus dados de contato para{" "}
              <b>negociação e execução de contrato</b> (art. 7º, V).
            </p>

            <h2 className="sec">Com quem compartilhamos</h2>
            <p>Só com os operadores necessários para o site funcionar e medir:</p>
            <ul className="crencas">
              <li>
                <b>Google</b> (Analytics e Ads): medição de audiência e de campanha.
              </li>
              <li>
                <b>Meta</b> (Pixel, Instagram, Facebook e WhatsApp): medição de campanha e o canal da conversa.
              </li>
              <li>
                <b>Microsoft</b> (Advertising e Bing): medição de campanha na busca da Microsoft.
              </li>
              <li>
                <b>Vercel</b>: hospedagem do site, registros técnicos de acesso e a sigla do estado (item 8).
              </li>
              {FORMULARIO_ATIVO && (
                <li>
                  <b>Resend</b>: entrega do e-mail gerado pelo formulário de contato.
                </li>
              )}
            </ul>
            <p>
              Esses fornecedores podem tratar os dados fora do Brasil, conforme as políticas deles.{" "}
              <b>Não vendemos, não alugamos e não cedemos dados</b> a terceiros para fins próprios.
            </p>

            <h2 className="sec">Por quanto tempo</h2>
            <p>
              Os dados de audiência ficam no Google Analytics conforme o prazo de retenção configurado na ferramenta.
              Os identificadores de clique de anúncio ficam no seu navegador até você limpar os dados do site. Os
              registros técnicos seguem o prazo da hospedagem. O histórico de conversa e os dados de contrato seguem os
              prazos legais e fiscais aplicáveis.
            </p>

            <h2 className="sec">Seus direitos</h2>
            <p>
              O art. 18 da LGPD te garante: confirmação de que existe tratamento; acesso aos dados; correção de dado
              incompleto ou desatualizado; anonimização, bloqueio ou eliminação de dado desnecessário ou tratado fora
              da lei; portabilidade; informação sobre com quem compartilhamos; e oposição a tratamento feito com base
              no legítimo interesse. Para exercer qualquer um deles, chame no{" "}
              <Link href={ROTA_PORTAO} data-wa={WA}>WhatsApp {WHATS_LABEL}</Link>.
            </p>

            <h2 className="sec">Como recusar a medição</h2>
            <p>
              Pela faixa do item 9. Sem o seu aceite, o Google e a Microsoft recebem só medição agregada, sem cookie
              de anúncio, e a Meta não recebe evento nenhum; com o aceite, os cookies dos três passam a valer. Para mudar de
              ideia, apague os cookies deste site no navegador, ou use o botão de rever a decisão na política do nosso
              aplicativo: a faixa volta na próxima visita, aqui e lá.
            </p>
            <p>Você também pode desligar a medição por fora, a qualquer momento:</p>
            <ul className="crencas">
              <li>
                <b>No navegador</b>: bloqueando cookies de terceiros, usando janela privada ou limpando os dados deste
                site (o que também apaga os identificadores <code>ar_</code>).
              </li>
              <li>
                <b>No Google</b>: pelo complemento oficial de desativação do Google Analytics e pelas configurações de
                anúncios da sua conta Google.
              </li>
              <li>
                <b>Na Meta</b>: pelas preferências de anúncios da sua conta no Instagram ou Facebook.
              </li>
              <li>
                <b>Na Microsoft</b>: pelo painel de privacidade e pelas configurações de anúncios da sua conta
                Microsoft.
              </li>
            </ul>

            <h2 className="sec">Crianças e adolescentes</h2>
            <p>
              O site é dirigido a médicos, clínicas e hospitais, não a crianças e adolescentes, e não coletamos dados
              deles de forma intencional.
            </p>

            <h2 className="sec" id="termos">
              Termos de uso
            </h2>
            <p>
              <b>Conteúdo informativo.</b> Os textos deste site explicam como trabalhamos comunicação para a área da
              saúde. Não são consulta, diagnóstico, orientação de tratamento nem promessa de resultado. Para questões
              de saúde, procure o seu médico.
            </p>
            <p>
              <b>Sem promessa comercial automática.</b> O site não vende, não emite orçamento automático e não fecha
              contrato. Toda proposta nossa vem por escrito, depois de uma conversa, e só ela vincula as partes.
            </p>
            <p>
              <b>Propriedade intelectual.</b> Textos, identidade visual, marca e código deste site são nossos. Você
              pode citar trechos com crédito e link para a página de origem; reprodução integral ou uso comercial
              precisa de autorização por escrito.
            </p>
            <p>
              <b>Nomes e sites de clientes.</b> Citamos clientes que já eram divulgados publicamente, e os links levam
              aos sites deles. As marcas são de seus titulares, e não respondemos pelo conteúdo, pela disponibilidade
              nem pela privacidade de sites de terceiros. Cliente que não queira mais aparecer aqui pede pelo nosso
              canal e sai.
            </p>
            <p>
              <b>Disponibilidade.</b> Fazemos o possível para manter o site no ar e correto, mas ele pode mudar ou ficar
              indisponível sem aviso, e informação pode ficar desatualizada entre uma revisão e outra.
            </p>
            <p>
              <b>Lei aplicável.</b> Estes termos seguem a legislação brasileira. Fica eleito o foro da comarca de
              Anápolis/GO para o que não se resolver em conversa.
            </p>

            <h2 className="sec">Mudanças nesta página</h2>
            <p>
              Quando a medição ou os termos mudarem, esta página muda junto e a data no topo é atualizada. A versão
              publicada em <b>{ATUALIZADO}</b> é a que vale hoje, no endereço{" "}
              <a href={`${SITE_URL}/politica-privacidade`}>{SITE_URL.replace("https://", "")}/politica-privacidade</a>.
            </p>

            <p>
              <Link href="/">← Voltar pra página inicial</Link>
            </p>
          </div>
        </article>
      </main>
      <FooterMapa atual="/politica-privacidade" proxima={["home", "contato"]} />
    </>
  );
}
