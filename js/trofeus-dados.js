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
        provisorio: false,
        nome: "Organização e Método — TBR 2025",
        ano: 2025,
        equipe: "",          // Nome da equipe que recebeu o prêmio
        integrantes: [],     // Nomes de quem ganhou: ["Nome 1", "Nome 2"]
        colocacao: "",       // Colocação, se houver uma confirmada
        fotoEquipe: "",      // Caminho da foto da equipe vencedora
        competicao: "Torneio Brasil de Robótica",
        etapa: "Regional Rio de Janeiro",
        categoria: "Middle 2",
        descricao: "Na etapa regional do Rio de Janeiro, a equipe recebeu o prêmio de Organização e Método na categoria Middle 2. O tema da temporada foi Vida Terrestre.",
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
    criarEspacoTrofeu(5, {
        modalidade: "TBR",
        foto: "assets/images/trofeus/tbr-05.png",
        fotoAlt: "Quinto troféu da TBR"
    }),

    criarEspacoTrofeu(10, {
        modalidade: "TBR",
        foto: "assets/images/trofeus/tbr-06.png",
        fotoAlt: "Sexto troféu da TBR"
    }),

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
    criarEspacoTrofeu(8, {
        modalidade: "FIRA",
        foto: "assets/images/trofeus/fira-02.png",
        fotoAlt: "Segundo troféu da FIRA"
    }),
    criarEspacoTrofeu(9, {
        modalidade: "FIRA",
        foto: "assets/images/trofeus/fira-03.png",
        fotoAlt: "Terceiro troféu da FIRA"
    }),
    criarEspacoTrofeu(25, {
        modalidade: "FIRA",
        foto: "assets/images/trofeus/fira-04.png",
        fotoAlt: "Quarto troféu da FIRA"
    }),


    // FEBIC — 5 troféus
    criarEspacoTrofeu(11, {
        modalidade: "FEBIC",
        foto: "assets/images/trofeus/febic-01.png",
        fotoAlt: "Primeiro troféu da FEBIC"
    }),
    criarEspacoTrofeu(12, {
        modalidade: "FEBIC",
        foto: "assets/images/trofeus/febic-02.png",
        fotoAlt: "Segundo troféu da FEBIC"
    }),
    criarEspacoTrofeu(13, {
        modalidade: "FEBIC",
        foto: "assets/images/trofeus/febic-03.png",
        fotoAlt: "Terceiro troféu da FEBIC"
    }),
    criarEspacoTrofeu(14, {
        modalidade: "FEBIC",
        foto: "assets/images/trofeus/febic-04.png",
        fotoAlt: "Quarto troféu da FEBIC"
    }),
    criarEspacoTrofeu(15, {
        modalidade: "FEBIC",
        foto: "assets/images/trofeus/febic-05.png",
        fotoAlt: "Quinto troféu da FEBIC"
    }),

    // Espaço Conceito — 4 troféus
    criarEspacoTrofeu(16, {
        modalidade: "CCBB",
        foto: "assets/images/trofeus/espaco-conceito-01.png",
        fotoAlt: "Primeiro troféu do Espaço Conceito"
    }),
    criarEspacoTrofeu(17, {
        modalidade: "CCBB",
        foto: "assets/images/trofeus/ccbb-02.png",
        fotoAlt: "Segundo troféu do CCBB"
    }),
    criarEspacoTrofeu(18, {
        modalidade: "CCBB",
        foto: "assets/images/trofeus/ccbb-03.png",
        fotoAlt: "Terceiro troféu do CCBB"
    }),


    // FLL — 2 troféus
    criarEspacoTrofeu(20, {
        modalidade: "FLL",
        foto: "assets/images/trofeus/fll-01.png",
        fotoAlt: "Primeiro troféu da FLL"
    }),
    criarEspacoTrofeu(21, {
        modalidade: "FLL",
        foto: "assets/images/trofeus/fll-02.png",
        fotoAlt: "Segundo troféu da FLL"
    }),

    // OBA — 1 medalha
    criarEspacoTrofeu(22, {
        modalidade: "OBA",
        foto: "assets/images/trofeus/oba-01.png",
        fotoAlt: "Medalha da Olimpíada Brasileira de Astronomia e Astronáutica"
    }),

    // FECTI — 2 medalhas
    criarEspacoTrofeu(23, {
        modalidade: "FECTI",
        foto: "assets/images/trofeus/fecti-01.png",
        fotoAlt: "Primeira medalha da FECTI"
    }),
    criarEspacoTrofeu(24, {
        modalidade: "FECTI",
        foto: "assets/images/trofeus/fecti-02.png",
        fotoAlt: "Segunda medalha da FECTI"
    }),
];