/* ==================================================
   CADASTRO DOS TROFÉUS — 21 ESPAÇOS

   Distribuição:
   TBR: 5
   OBR: 1
   FIRA: 4
   FEBIC: 5
   Espaço Conceito: 4
   FLL: 2
================================================== */

function criarEspacoTrofeu(numero, dados = {}) {
    const identificador = String(numero).padStart(2, "0");

    return {
        id: `trofeu-${identificador}`,
        provisorio: true,
        nome: `Troféu ${identificador} — a cadastrar`,

        modalidade: "",
        ano: "",
        equipe: "",
        integrantes: [],

        competicao: "",
        etapa: "",
        categoria: "",
        colocacao: "",
        descricao: "",

        foto: "",
        fotoAlt: "",
        fotoEquipe: "",
        fotoEquipeAlt: "",

        ...dados
    };
}

window.TROFEUS = [

    // TBR — 5 troféus
    criarEspacoTrofeu(1, {
    modalidade: "TBR",
    video: "assets/videos/trofeus/tbr-01.mp4",
    foto: "assets/images/trofeus/tbr-01.png",
    fotoAlt: "Troféu da TBR"
}),
    criarEspacoTrofeu(2, {
    modalidade: "TBR",
    foto: "assets/images/trofeus/tbr-02.png",
    fotoAlt: "Segundo troféu da TBR"
}),
    criarEspacoTrofeu(3, {
    modalidade: "TBR",
    foto: "assets/images/trofeus/tbr-03.png",
    fotoAlt: "Terceiro troféu da TBR"
}),
   criarEspacoTrofeu(4, {
    modalidade: "TBR",
    foto: "assets/images/trofeus/tbr-04.png",
    fotoAlt: "Quarto troféu da TBR"
}),
    criarEspacoTrofeu(5, { modalidade: "TBR" }),

    // OBR — 1 troféu
    criarEspacoTrofeu(6, {
    modalidade: "OBR",
    foto: "assets/images/trofeus/obr-01.png",
    fotoAlt: "Troféu da OBR"
}),

    // FIRA — 4 troféus
    criarEspacoTrofeu(7, {
    modalidade: "FIRA",
    foto: "assets/images/trofeus/fira.png",
    fotoAlt: "Primeiro troféu da FIRA"
}),
    criarEspacoTrofeu(8, { modalidade: "FIRA" }),
    criarEspacoTrofeu(9, { modalidade: "FIRA" }),
    

    // FEBIC — 5 troféus
    criarEspacoTrofeu(11, { modalidade: "FEBIC" }),
    criarEspacoTrofeu(12, { modalidade: "FEBIC" }),
    criarEspacoTrofeu(13, { modalidade: "FEBIC" }),
    criarEspacoTrofeu(14, { modalidade: "FEBIC" }),
    criarEspacoTrofeu(15, { modalidade: "FEBIC" }),

    // Espaço Conceito — 4 troféus
    criarEspacoTrofeu(16, {
    modalidade: "CCBB",
    foto: "assets/images/trofeus/espaco-conceito-01.png",
    fotoAlt: "Primeiro troféu do Espaço Conceito"
}),
    criarEspacoTrofeu(17, { modalidade: "CCBB" }),
    criarEspacoTrofeu(18, { modalidade: "CCBB" }),
    criarEspacoTrofeu(19, { modalidade: "CCBB" }),

       // FLL — 2 troféus
    criarEspacoTrofeu(20, { modalidade: "FLL" }),
    criarEspacoTrofeu(21, { modalidade: "FLL" }),

    // OBA — 1 troféu
    criarEspacoTrofeu(22, { modalidade: "OBA" }),

    // FECTI — 2 troféus
    criarEspacoTrofeu(23, { modalidade: "FECTI" }),
    criarEspacoTrofeu(24, { modalidade: "FECTI" })

];