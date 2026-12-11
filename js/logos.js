/* Logos locais. Para trocar uma imagem, atualize apenas o arquivo correspondente. */
(() => {
    const base = new URL('../assets/images/modalidades/', document.currentScript.src);
    window.LARANJITOS_LOGOS = {
        coderz: { src: new URL('coderz.png', base).href, alt: 'Logo da CoderZ League Pro' },
        fll: { src: new URL('fll.png', base).href, alt: 'Logo FIRST LEGO League' },
        tbr: { src: new URL('tbr.svg', base).href, alt: 'Logo Torneio Brasil de Robótica' },
        obr: { src: new URL('obr.png', base).href, alt: 'Logo Olimpíada Brasileira de Robótica' },
        fira: { src: new URL('fira.png', base).href, alt: 'Logo FIRA' },
        febic: { src: new URL('febic.png', base).href, alt: 'Logo FEBIC 2026' }
    };
})();
