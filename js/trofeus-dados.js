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
        provisorio: false,
        nome: "2º lugar geral — TBR High 2026",
        ano: 2026,
        equipe: "Laranjitos",
        competicao: "Torneio Brasil de Robótica",
        etapa: "Regional Rio de Janeiro",
        categoria: "High",
        colocacao: "2º lugar geral",
        descricao: "A equipe Laranjitos conquistou o 2º lugar geral na categoria High da etapa regional do Rio de Janeiro da TBR 2026.",
        foto: "assets/images/trofeus/tbr-02.png",
        fotoAlt: "Segundo troféu da TBR"
    }),
    criarEspacoTrofeu(3, {
        modalidade: "TBR",
        provisorio: false,
        nome: "1º lugar geral — TBR Technic 2026",
        ano: 2026,
        equipe: "Laranjitos",
        competicao: "Torneio Brasil de Robótica",
        etapa: "Regional Rio de Janeiro",
        categoria: "Technic",
        colocacao: "1º lugar geral",
        descricao: "A equipe Laranjitos conquistou o 1º lugar geral na categoria Technic da etapa regional do Rio de Janeiro da TBR 2026.",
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
        provisorio: false,
        nome: "1º lugar — Ciências Agrárias",
        ano: 2023,
        categoria: "Ciências Agrárias",
        colocacao: "1º lugar",
        foto: "assets/images/trofeus/febic-05.png",
        fotoAlt: "Quinto troféu da FEBIC"
    }),

    // Espaço Conceito — 4 troféus
    criarEspacoTrofeu(16, {
        nome: "1º lugar — Resgate",
        modalidade: "CCBB",
        ano: "2024",
        equipe: "Laranjitos",
        competicao: "3ª edição da Batalha de Robôs do CCBB RJ",
        categoria: "Resgate · nível Júnior",
        colocacao: "1º lugar",
        descricao: "Em 2024, a equipe Laranjitos conquistou o 1º lugar no Resgate na 3ª edição da Batalha de Robôs do CCBB RJ.",
        foto: "assets/images/trofeus/espaco-conceito-01.png",
        fotoAlt: "Troféu de 1º lugar no Resgate do CCBB RJ em 2024",
        provisorio: false
    }),

    criarEspacoTrofeu(17, {
        nome: "2º lugar — Corrida de Robôs",
        modalidade: "CCBB",
        ano: "2025",
        equipe: "Laranjitos",
        competicao: "4ª edição da Batalha de Robôs do CCBB RJ",
        categoria: "Corrida de Robôs",
        colocacao: "2º lugar",
        descricao: "A Laranjitos conquistou o 2º lugar na prova de Corrida de Robôs.",
        foto: "assets/images/trofeus/ccbb-02.png",
        fotoAlt: "Troféu de 2º lugar da Batalha de Robôs do CCBB RJ",
        provisorio: false
    }),
    criarEspacoTrofeu(27, {
        nome: "2º lugar — Resgate",
        modalidade: "CCBB",
        ano: "2025",
        equipe: "Laranjitos",
        competicao: "4ª edição da Batalha de Robôs do CCBB RJ",
        categoria: "Resgate",
        colocacao: "2º lugar",
        descricao: "A Laranjitos conquistou o 2º lugar na prova de Resgate.",
        foto: "assets/images/trofeus/ccbb-02.png",
        fotoAlt: "Troféu de 2º lugar da Batalha de Robôs do CCBB RJ",
        provisorio: false
    }),
    criarEspacoTrofeu(18, {
    nome: "3º lugar — Resgate",
    modalidade: "CCBB",
    ano: "2025",
    equipe: "Laranjitos",
    competicao: "4ª edição da Batalha de Robôs do CCBB RJ",
    categoria: "Resgate",
    colocacao: "3º lugar",
    descricao: "Na 4ª edição da Batalha de Robôs do CCBB RJ, esta formação da Laranjitos conquistou o 2º e o 3º lugar no Resgate.",
    foto: "assets/images/trofeus/ccbb-03.png",
    fotoAlt: "Troféu de 3º lugar no Resgate do CCBB RJ em 2025",
    provisorio: false
}),


    // FLL — 2 troféus
    criarEspacoTrofeu(20, {
        modalidade: "FLL",
        provisorio: false,
        nome: "2º lugar — Design do Robô",
        categoria: "Design do Robô",
        colocacao: "2º lugar",
        foto: "assets/images/trofeus/fll-01.png",
        fotoAlt: "Primeiro troféu da FLL"
    }),
    criarEspacoTrofeu(21, {
        modalidade: "FLL",
        provisorio: false,
        nome: "3º lugar — Design do Robô",
        categoria: "Design do Robô",
        colocacao: "3º lugar",
        ano: 2022,
        etapa: "Regional Rio de Janeiro",
        foto: "assets/images/trofeus/fll-02.png",
        fotoAlt: "Segundo troféu da FLL"
    }),

    // OBA — 1 medalha
    criarEspacoTrofeu(22, {
        tituloConquista: "Medalha OBA",
        modalidade: "OBA",
        foto: "assets/images/trofeus/oba-01.png",
        fotoAlt: "Medalha da Olimpíada Brasileira de Astronomia e Astronáutica"
    }),

    // FECTI — 2 medalhas
    criarEspacoTrofeu(23, {
        tituloConquista: "Medalha FECTI 01",
        modalidade: "FECTI",
        foto: "assets/images/trofeus/fecti-01.png",
        fotoAlt: "Primeira medalha da FECTI"
    }),
    criarEspacoTrofeu(24, {
        tituloConquista: "Medalha FECTI 02",
        modalidade: "FECTI",
        foto: "assets/images/trofeus/fecti-02.png",
        fotoAlt: "Segunda medalha da FECTI"
    }),
    criarEspacoTrofeu(26, {
        provisorio: false,
        nome: "Campeã mundial — CoderZ League Pro",
        foto: "assets/images/modalidades/coderz-01.png",
        fotoAlt: "Troféu da equipe Laranjitos, campeã mundial da CoderZ League Pro em 2023",
        modalidade: "CoderZ",
        ano: "2023",
        equipe: "Laranjitos",
        competicao: "CoderZ League Pro",
        etapa: "Mundial",
        categoria: "Pro",
        colocacao: "1º lugar",
        descricao: "A equipe Laranjitos, da Escola SESI Laranjeiras, representou o Brasil e conquistou o título mundial da CoderZ League Pro em 2023."
    }),
];
// Vídeos da prateleira, na ordem dos troféus de cada modalidade.
{
    const videosPorModalidade = {
        TBR:   ["tbr-01", "tbr-02", "tbr-03", null, "tbr-05"],
        OBR:   ["obr-01"],
        FIRA:  ["fira-01", "fira-02", "fira-03", "fira-04"],
        FEBIC: ["febic-01", "febic-02", "febic-03", "febic-04"],
        FLL:   ["fll-01", "fll-02"],
        FECTI: ["fecti-01", "fecti-02"]
    };

    for (const [modalidade, videos] of Object.entries(videosPorModalidade)) {
        const trofeus = window.TROFEUS.filter(t => t.modalidade === modalidade);

        trofeus.forEach((trofeu, indice) => {
            const arquivo = videos[indice];
            if (arquivo) {
                trofeu.video = `assets/Videos/Trofeus/${arquivo}.mp4`;
            }
        });
    }

    // No CCBB, os dois cards de 2º lugar usam a mesma foto e o mesmo vídeo.
    const videosCCBB = {
        "espaco-conceito-01": "ccbb-01",
        "ccbb-01": "ccbb-01",
        "ccbb-02": "ccbb-02",
        "ccbb-03": "ccbb-03"
    };

    for (const trofeu of window.TROFEUS.filter(t => t.modalidade === "CCBB")) {
        const foto = (trofeu.foto || "").split("/").pop();
        const arquivo = videosCCBB[foto.replace(/\.[^.]+$/, "")];
        if (arquivo) {
            trofeu.video = `assets/Videos/Trofeus/${arquivo}.mp4`;
        }
    }
}