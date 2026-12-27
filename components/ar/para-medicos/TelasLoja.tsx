import type { TelaLoja } from "@/content/telas-loja";

/** As telas de uma categoria, no molde dos prints de loja de app: frase em cima, a peça em uso
 *  embaixo, todas do mesmo tamanho. O vídeo só baixa no toque (preload="none"). */
export function TelasLoja({ telas, id, titulo }: { telas: TelaLoja[]; id: string; titulo: string }) {
  return (
    <ul className="pm-trilho pm-loja" id={id} tabIndex={0} aria-label={`Trabalhos de ${titulo}`}>
      {telas.map((t) => (
        <li key={t.id} className={`lj-tela lj-tela-${t.aparelho}`}>
          <figure>
            <figcaption>
              <b>{t.frase}</b>
              <span>{t.linha}</span>
            </figcaption>
            <div className="lj-tela-palco">
              <img src={t.imagem} alt={t.alt} width={t.largura} height={t.altura} loading="lazy" decoding="async" />
              {t.video && (
                <button type="button" className="lj-tela-play" data-video={t.video} data-clipe={t.clipe ? t.alt : undefined} aria-label={t.clipe ? `Ver o vídeo: ${t.frase}` : `Ver em movimento: ${t.frase}`}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path d="M7 4l13 8-13 8z" fill="currentColor" />
                  </svg>
                </button>
              )}
            </div>
          </figure>
        </li>
      ))}
    </ul>
  );
}

/** Toque: põe o vídeo por cima da imagem e toca. Segundo toque, ou toque em outra tela: o vídeo sai e a
 *  imagem volta inteira (um gráfico parado no meio mostraria número errado).
 *  O clipe (data-clipe) toca com som e com os controles do navegador; a capa volta quando ele acaba ou
 *  quando outra tela começa. */
export const TELAS_LOJA_JS = `
(function(){
  document.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('.lj-tela-play') : null;
    if (!b) return;
    var palco = b.parentNode, v = palco.querySelector('video'), clipe = b.getAttribute('data-clipe');
    function tira(x){
      var p = x.parentNode; if (!p) return;
      p.removeAttribute('data-tocando'); p.removeAttribute('data-clipe-aberto'); p.removeChild(x);
      x.removeAttribute('src'); x.load(); // para de baixar: sem isso, o próximo vídeo espera este terminar
    }
    if (!v) {
      v = document.createElement('video');
      v.playsInline = true; v.setAttribute('playsinline', '');
      v.poster = palco.querySelector('img').currentSrc;
      if (clipe) {
        v.controls = true; v.setAttribute('aria-label', clipe);
        v.addEventListener('ended', function(){ if (!document.fullscreenElement) tira(v); });
        palco.setAttribute('data-clipe-aberto', '');
      } else {
        v.muted = true; v.loop = true; v.setAttribute('muted', '');
        v.addEventListener('playing', function(){ palco.setAttribute('data-tocando', ''); });
        v.addEventListener('pause', function(){ tira(v); });
      }
      v.src = b.getAttribute('data-video');
      palco.insertBefore(v, b);
      if (clipe) v.focus({ preventScroll: true });
    }
    if (v.paused) {
      var outros = document.querySelectorAll('.lj-tela-palco video');
      for (var i = 0; i < outros.length; i++) if (outros[i] !== v) { outros[i].pause(); tira(outros[i]); }
      var p = v.play(); if (p && p.catch) p.catch(function(){});
    } else v.pause();
  });
  document.addEventListener('fullscreenchange', function(){
    if (document.fullscreenElement) return;
    var v = document.querySelectorAll('.lj-tela-palco[data-clipe-aberto] video');
    for (var i = 0; i < v.length; i++) if (v[i].ended) v[i].dispatchEvent(new Event('ended'));
  });
})();
`;
