// Os clipes de trabalho da agência na home, 28 segundos cada (dono, 2026-12-26). Os arquivos estão em
// content/videos-casa.ts; nas páginas de serviço o texto é o `clipe` de content/cartas-molde.ts.
import type { IdVideoCasa } from "@/content/videos-casa";

export const CLIPES_TRABALHO: {
  kicker: string;
  titulo: string;
  acento: string;
  lede: string;
  itens: { id: IdVideoCasa; nome: string; href: string }[];
} = {
  kicker: "Em vídeo",
  titulo: "O nosso trabalho",
  acento: "em 28 segundos.",
  lede: "Escolha um clipe e veja o que a agência entrega.",
  itens: [
    { id: "clipe-sites", nome: "Site e SEO", href: "/cartas/site-seo" },
    { id: "clipe-reels", nome: "Vídeo", href: "/cartas/video" },
    { id: "clipe-anuncios", nome: "Anúncios", href: "/cartas/google-ads" },
    { id: "clipe-artes", nome: "Redes sociais", href: "/cartas/redes-sociais" },
    { id: "clipe-tv-recepcao", nome: "TV da recepção", href: "/cartas/tv-corporativa" },
  ],
};
