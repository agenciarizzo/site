import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { INDEXABLE, SITE_URL, ORG_JSONLD } from "@/lib/site";
import { Medicao } from "@/components/Medicao";
import { GuardaOrigem } from "@/components/GuardaOrigem";
import { PortaoGesto } from "@/components/PortaoGesto";
import { Analytics } from "@vercel/analytics/next";
import { OG_BASE } from "@/lib/og-rota";

// Tipografia oficial da Linha Athos, com os arquivos NO REPO (app/fontes, licença OFL). Até
// 2026-12-22 o build baixava as duas do Google a cada deploy, e um deploy de produção caiu por
// isso. São os mesmos woff2 variáveis (subconjunto latino) que o next/font/google servia:
// Geist (display e corpo) · JetBrains Mono (kickers). Rockwell só no logo real.
// Roboto Slab SAIU em 2026-09-20 (handoff do Claude Design, decisão do cliente):
// o papel de display passa a ser servido por Geist — `--font-slab` no
// `app/globals.css` vira alias pra `--font-geist`, os tokens `--slab-*`
// mantêm o nome de propósito (renomear seria vassoura, §🌿-2 do rizzo-os).
// Geist ganhou o peso 200 em 2026-09-13 (display leve do Claude Design) e o
// 600 em 2026-09-20: além do handoff usar peso 600 span 31 vezes na Home, o
// `ar-v3.css`/`home-diagonal.css`/`cidade-v3.css` já pediam Geist 600 sem a
// face carregada — peso sintético, que esta lista corrige de graça. Peso
// sintético está proibido: sem a face real o navegador "engrossa"/"afina" o
// vizinho e a letra sai deformada.
const geist = localFont({
  src: "./fontes/geist-latin.woff2",
  weight: "200 800",
  variable: "--font-geist",
  display: "swap",
});
// Só 400 e 700, como antes: a faixa inteira faria um 600 pedido no CSS sair mais fino que hoje.
const mono = localFont({
  src: [
    { path: "./fontes/jetbrains-mono-latin.woff2", weight: "400", style: "normal" },
    { path: "./fontes/jetbrains-mono-latin.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Marketing Médico · Agência Rizzo | Agenda cheia não é sorte, é estrutura",
    template: "%s | Agência Rizzo",
  },
  description:
    "Marketing de médicos e clínicas desde 2012. Como a estrutura (site rápido, conteúdo com dados, constância) enche a agenda de paciente orgânico.",
  metadataBase: new URL(SITE_URL),
  // og:image default de todo o site. Sem ela, link colado no WhatsApp saía sem cartão
  // — e o WhatsApp é o CTA único da casa. A capa é estática (public/og/), gerada pelo
  // motor da Linha Athos; página que quiser a sua sobrescreve `openGraph` inteiro
  // (o merge do Next é por objeto, não por campo — repetir type/locale/siteName lá).
  // A base mora em lib/og-rota.ts (2026-11-04): a página usa `ogDaRota(rota)`, que
  // repete esta mesma base e soma o `og:url` da rota.
  openGraph: OG_BASE,
  twitter: { card: "summary_large_image" },
  // Produção indexa; preview e dev nascem noindex (ver INDEXABLE em lib/site.ts).
  robots: { index: INDEXABLE, follow: INDEXABLE },
  // Verificação do Bing Webmaster Tools para a propriedade `www` (2026-11-25,
  // PARKING [I-01]): a propriedade antiga era o apex, e os backlinks que apontam
  // pro `www` caíam fora dela. O código não é segredo, é público por desenho.
  verification: { other: { "msvalidate.01": "BA34BA1DD6CE981CF78CCFC28D1EF969" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${geist.variable} ${mono.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }} />
      </head>
      <body>
        <Medicao />
        {/* Fora da Medicao: a atribuição do texto do WhatsApp vale também em
            preview e dev, onde a medição não roda. */}
        <GuardaOrigem />
        {/* O gesto do portão mora aqui, e não na página: o ouvinte é do
            documento, então vale em TODA entrada no /whatsapp (ver o porquê
            no próprio componente). */}
        <PortaoGesto />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
