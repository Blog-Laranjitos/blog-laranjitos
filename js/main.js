
/* ==================================================
   MENU MOBILE
================================================== */

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

        const menuAberto = mainNav.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(menuAberto)
        );

        menuToggle.setAttribute(
            "aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu"
        );

        menuToggle.textContent = menuAberto ? "×" : "☰";

    });


    mainNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            mainNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menu");

            menuToggle.textContent = "☰";

        });

    });

}


/* ==================================================
   PÁGINAS INDIVIDUAIS DAS MODALIDADES
================================================== */

const modalityPage = document.querySelector("[data-modality-page]");

if (modalityPage) {

    /*
        DADOS DAS MODALIDADES

        Quando recebermos os documentos oficiais,
        atualizaremos estas informações.

        Os arquivos PDF deverão ficar em:
        assets/documents/
    */

    const modalityData = {

        fll: {
            code: "FLL",
            name: "FIRST LEGO League",

            description:
                "Acompanhe as equipes, temporadas, documentos e conquistas da FLL.",

            season: "Temporada 2026/27",
            theme: "Bioglow",

            team: "Laranjitos",
            members: "Equipe da temporada 2026/27.",
            teamPhoto: "../assets/images/modalidades/fll-equipe-2026-27.jpg",

            stage: "Etapa regional",
            stageDescription: "A equipe está se preparando para a etapa regional da FLL.",
            document: "../assets/documents/fll-bioglow-2026-27.pdf",
            documentName: "Bioglow — Temporada 2026/27",

            achievements: [],
            photos: [
                {
                    src: "../assets/images/modalidades/fll-galeria-01.jpeg",
                    alt: "Primeiro registro da galeria da FLL"
                },
                {
                    src: "../assets/images/modalidades/fll-galeria-02.jpeg",
                    alt: "Segundo registro da galeria da FLL"
                },
                {
                    src: "../assets/images/modalidades/fll-galeria-03.jpeg",
                    alt: "Terceiro registro da galeria da FLL"
                },
                {
                    src: "../assets/images/modalidades/fll-galeria-04.jpeg",
                    alt: "Quarto registro da galeria da FLL"
                }
            ],
            previousSeasons: []
        },


        ccbb: {
            code: "CCBB",
            name: "Centro Cultural Banco do Brasil",
            description: "Conheça a participação dos Laranjitos na Batalha de Robôs do CCBB RJ.",

            season: "4ª edição — 2025",
            theme: "Batalha de Robôs",
            team: "Laranjitos",
            teamPhoto: "../assets/images/modalidades/ccbb-equipe-2025.png",
            members: "Escola Firjan SESI Laranjeiras.",

            stage: "2º lugar em duas provas",
            stageDescription: "Na edição de 2025, conquistamos o 2º lugar na Corrida de Robôs e o 2º lugar no Resgate.",

            document: null,
            documentName: "Documento da equipe",

            achievements: [
                {
                    title: "2º lugar — Corrida de Robôs",
                    description: "4ª edição da Batalha de Robôs do CCBB RJ, em 2025."
                },
                {
                    title: "2º lugar — Resgate",
                    description: "4ª edição da Batalha de Robôs do CCBB RJ, em 2025."
                }
            ],

            photos: [
                {
                    src: "../assets/images/modalidades/ccbb-resgate-2025.png",
                    alt: "Equipe Laranjitos que conquistou o 2º lugar no Resgate e o 3º lugar na 4ª edição do CCBB, em 2025."
                },
                {
                    src: "../assets/images/modalidades/ccbb-equipe-2025.png",
                    alt: "Equipe Laranjitos na 4ª edição da Batalha de Robôs do CCBB RJ, em 2025."
                },
                {
                    src: "../assets/images/modalidades/ccbb-equipe-2024.png",
                    alt: "Equipe SESI Laranjitos na 3ª edição da Batalha de Robôs do CCBB RJ, em 2024."
                }
            ],
            previousSeasons: [
                {
                    name: "2025 — Na 4ª edição da Batalha de Robôs do CCBB RJ, esta formação da Laranjitos conquistou o 2º lugar na Corrida de Robôs.",
                    photo: "../assets/images/modalidades/ccbb-equipe-2025.png",
                    photoAlt: "Equipe Laranjitos que conquistou o 2º lugar na Corrida de Robôs em 2025."
                },
                {
                    name: "2025 — Na 4ª edição da Batalha de Robôs do CCBB RJ, esta formação da Laranjitos conquistou o 2º e o 3º lugar no Resgate.",
                    photo: "../assets/images/modalidades/ccbb-resgate-2025.png",
                    photoAlt: "Equipe Laranjitos do Resgate na Batalha de Robôs do CCBB RJ em 2025."
                },
                {
                    name: "2024 — A equipe SESI Laranjitos competiu no nível Júnior e conquistou o 1º lugar na prova de Resgate da 3ª edição da Batalha de Robôs do CCBB RJ.",
                    photo: "../assets/images/modalidades/ccbb-equipe-2024.png",
                    photoAlt: "Equipe SESI Laranjitos na Batalha de Robôs do CCBB RJ em 2024."
                }
            ]
        }, coderz: {
            code: "CoderZ",
            name: "CoderZ League Pro",
            description: "Conheça a conquista mundial da Laranjitos na competição on-line CoderZ League Pro.",

            season: "Mundial de 2023",
            theme: "Categoria Pro",
            team: "Laranjitos",
            teamPhoto: "../assets/images/modalidades/coderz-equipe-2023.png",
            members: "Escola SESI Laranjeiras, Brasil.",

            stage: "Campeã mundial",
            stageDescription: "A Laranjitos conquistou o 1º lugar mundial na categoria Pro em 2023.",

            document: null,
            documentName: "Documento da equipe",

            achievements: [
                {
                    title: "Campeã mundial de 2023",
                    description: "Representando o Brasil, a equipe Laranjitos venceu a CoderZ League Pro."
                }
            ],

            photos: [],
            previousSeasons: [
                {
                    name: "Nossa única participação na CoderZ League Pro foi em 2023, quando conquistamos o título mundial."
                }
            ]
        },
        tbr: {
            code: "TBR",
            name: "Torneio Brasil de Robótica",

            description:
                "Acompanhe as equipes Laranjitos nas categorias Technic e Hi-tech do Torneio Brasil de Robótica.",

            season: "Temporada 2026",
            theme: "Educação, Trabalho e Sustentabilidade.",

            team: "Laranjitos",
            members: "Equipes das categorias Technic e Hi-tech.",

            teams: [
                {
                    name: "Laranjitos — Technic",
                    result: "1º lugar na etapa regional.",
                    photo: "../assets/images/modalidades/tbr-technic-equipe.jpg",
                    banner: "../assets/documents/tbr-technic-banner.png"
                },
                {
                    name: "Laranjitos — High-tech",
                    result: "2º lugar na etapa regional.",
                    photo: "../assets/images/modalidades/tbr-hitech-equipe.jpg",
                    banner: "../assets/documents/tbr-hitech-banner.png"
                }
            ],

            stage: "Classificadas para a Nacional",
            stageDescription:
                "As duas equipes se preparam para a etapa nacional da TBR no Paraná.",

            document: null,
            documentName: "Documentos das equipes",

            achievements: [],
            photos: [],
            previousSeasons: []
        },


        obr: {
            code: "OBR",
            name: "Olimpíada Brasileira de Robótica",

            description:
                "Acompanhe as equipes, temporadas, documentos e conquistas da OBR.",

            season: "Temporada 2026",
            theme: "Olimpíada Brasileira de Robótica",

            team: "Laranja Hi-tech",
            members: "Equipe participante da temporada 2026.",
            teamPhoto: "../assets/images/modalidades/obr-equipe-2026.jpg",

            stage: "Etapa nacional concluída",
            stageDescription:
                "A equipe Laranja Hi-tech concluiu sua participação na etapa nacional da OBR em 2026.",

            document: "../assets/documents/obr-banner-2026.pdf",
            documentName: "Banner da equipe Laranja Hi-tech — 2026",

            achievements: [],
            photos: [
                {
                    src: "../assets/images/modalidades/obr-galeria-01.jpeg",
                    alt: "Registro 1 da equipe na OBR"
                },
                {
                    src: "../assets/images/modalidades/obr-galeria-02.jpeg",
                    alt: "Registro 2 da equipe na OBR"
                },
                {
                    src: "../assets/images/modalidades/obr-galeria-03.jpeg",
                    alt: "Registro 3 da equipe na OBR"
                },
                {
                    src: "../assets/images/modalidades/obr-galeria-04.jpeg",
                    alt: "Registro 4 da equipe na OBR"
                },
                {
                    src: "../assets/images/modalidades/obr-galeria-05.jpeg",
                    alt: "Registro 5 da equipe na OBR"
                },
                {
                    src: "../assets/images/modalidades/obr-galeria-06.jpeg",
                    alt: "Registro 6 da equipe na OBR"
                },
                {
                    src: "../assets/images/modalidades/obr-galeria-07.jpeg",
                    alt: "Registro 7 da equipe na OBR"
                },
                {
                    src: "../assets/images/modalidades/obr-galeria-08.jpeg",
                    alt: "Registro 8 da equipe na OBR"
                }
            ],
            previousSeasons: []
        },


        febic: {
            code: "FEBIC",
            name: "Feira Brasileira de Iniciação Científica",
            description: "Veja as conquistas da Laranjitos na FEBIC de 2023, em Pomerode, Santa Catarina.",
            season: "FEBIC 2023",
            theme: "Pomerode, Santa Catarina.",
            team: "Laranjitos",
            teamPhoto: "../assets/images/modalidades/febic-eqp-2023.jpeg",
            members: "",
            stage: "Credencial para a GENIUS Olympiad",
            stageDescription: "A equipe conquistou a credencial na FEBIC de 2023 e viajou a Nova York para participar da GENIUS Olympiad.",
            document: null,
            documentName: "Documento do projeto FEBIC",
            achievements: [],
            photos: [
                {
                    src: "../assets/images/modalidades/febic-eqp-2023.jpeg",
                    alt: "Três integrantes da Laranjitos seguram as bandeiras na FEBIC de 2023."
                }
            ],
            previousSeasons: [
                {
                    name: "2023 — Feira Brasileira de Iniciação Científica em Pomerode (SC).",
                    photo: "../assets/images/modalidades/febic-eqp-2023.jpeg",
                    photoAlt: "Integrantes da equipe Laranjitos com as bandeiras."
                }
            ]
        },

        fira: {
            code: "FIRA",
            name: "FIRA",

            description:
                "Acompanhe as equipes, temporadas, documentos e conquistas da FIRA.",

            season: "Última participação em 2023",
            theme: "Registros da participação da equipe na FIRA.",

            team: "Equipe de 2023",
            members: "Formação que representou a unidade na FIRA em 2023.",
            teamPhoto: "../assets/images/modalidades/fira-equipe-2023.jpeg",

            stage: "Sem temporada atual",
            stageDescription:
                "A equipe não participa de uma temporada atual da FIRA. Sua última participação foi em 2023.",

            document: null,
            documentName: "",

            achievements: [],
            photos: [
                {
                    src: "../assets/images/modalidades/fira-galeria-01.jpeg",
                    alt: "Primeiro registro da equipe em competições"
                },
                {
                    src: "../assets/images/modalidades/fira-galeria-02.jpeg",
                    alt: "Segundo registro da equipe em competições"
                },
                {
                    src: "../assets/images/modalidades/fira-galeria-03.jpeg",
                    alt: "Terceiro registro da equipe em competições"
                },
                {
                    src: "../assets/images/modalidades/fira-galeria-04.jpeg",
                    alt: "Quarto registro da equipe em competições"
                }
            ],
            previousSeasons: []
        }

    };
    const novasParticipacoes = [
        { chave: "ccbb", sigla: "CCBB", nome: "Centro Cultural Banco do Brasil" },
        { chave: "oba", sigla: "OBA", nome: "Olimpíada Brasileira de Astronomia e Astronáutica", medalhas: "Uma medalha registrada no acervo da Laranjitos." },
        { chave: "fecti", sigla: "FECTI", nome: "Feira de Ciência, Tecnologia e Inovação do Estado do Rio de Janeiro", medalhas: "Duas medalhas registradas no acervo da Laranjitos." }
    ];

    for (const { chave, sigla, nome, medalhas } of novasParticipacoes) {
        if (modalityData[chave]) continue;

        modalityData[chave] = {
            code: sigla,
            name: nome,
            description: medalhas || `Participação da equipe Laranjitos — ${sigla}.`,
            participacaoEmAtualizacao: Boolean(medalhas),
            season: "Edição a confirmar",
            theme: "Tema a informar.",
            team: "Equipe a informar",
            members: "Integrantes a informar.",
            stage: "Etapa a confirmar",
            stageDescription: "Detalhes da participação a informar.",
            document: null,
            documentName: `Documento do projeto — ${sigla}`,
            achievements: [],
            photos: [],
            previousSeasons: []
        };
    }


    /* IDENTIFICAR A MODALIDADE */

    const params = new URLSearchParams(window.location.search);

    const modalityKey = (
        params.get("modalidade") || ""
    ).toLowerCase();


    const selectedModality = modalityData[modalityKey];


    if (!selectedModality) {

        document.getElementById("modality-page-title").textContent =
            "Modalidade não encontrada";

        document.getElementById("modality-page-description").textContent =
            "Volte à página de modalidades e escolha uma das opções disponíveis.";

    } else {

        const modality = selectedModality;
        const brand = document.getElementById("modality-brand");
        const brandImage = document.getElementById("modality-brand-image");
        const logo = window.LARANJITOS_LOGOS?.[modalityKey];
        if (brand && brandImage && logo) {
            brandImage.src = logo.src;
            brandImage.alt = logo.alt;
            brand.hidden = false;
        }


        /* ==================================================
           INFORMAÇÕES PRINCIPAIS
        ================================================== */

        document.getElementById("modality-page-title").textContent =
            `${modality.code} — ${modality.name}`;

        document.getElementById("modality-page-description").textContent =
            modality.description;

        document.title =
            `${modality.code} | Laranjitos`;


        document.getElementById("modality-season-name").textContent =
            modality.season;

        document.getElementById("modality-season-theme").textContent =
            modality.theme;


        document.getElementById("modality-team-name").textContent =
            modality.team;
        if (modality.code === "FEBIC") {
            const secao = document.getElementById("modality-season-name").closest("section");
            secao.querySelector(".section-heading h2").textContent = "Participação confirmada em 2023";
            secao.querySelector(".section-heading p").textContent = "Confira o registro da equipe na feira em Santa Catarina.";
            document.querySelector(".season-stage-card .season-detail-label").textContent = "CONQUISTA";
        }
        if (modality.code === "CoderZ") {
            const secao = document.getElementById("modality-season-name").closest("section");
            secao.querySelector(".section-heading h2").textContent = "Participação em 2023";
            secao.querySelector(".section-heading p").textContent =
                "Conheça a equipe que representou o Brasil na disputa mundial.";
        }
        if (modality.code === "CCBB") {
            const secao = document.getElementById("modality-season-name").closest("section");
            secao.querySelector(".section-heading h2").textContent = "Última temporada";
        }
        if (modality.code === "FIRA") {
            document.body.classList.add("pagina-fira");

            const secaoParticipacao = document
                .getElementById("modality-season-name")
                .closest("section");

            secaoParticipacao.querySelector(".section-heading h2").textContent =
                "Nossa última participação";

            secaoParticipacao.querySelector(".section-heading p").textContent =
                "Conheça a equipe que participou da FIRA em 2023.";

            const secaoDocumentos = document.querySelector(
                ".modality-document-section"
            );
            secaoDocumentos.style.display = "none";
        } document.getElementById("modality-team-members").textContent =
            modality.members;
        if (modality.teamPhoto) {
            const fotoEquipe = document.createElement("img");
            fotoEquipe.src = modality.teamPhoto;
            fotoEquipe.alt = `${modality.team} — ${modality.code}. ${modality.season}.`;
            fotoEquipe.className = "foto-equipe-fll";

            if (modality.code === "FIRA") {
                fotoEquipe.style.width = "100%";
                fotoEquipe.style.height = "180px";
                fotoEquipe.style.objectFit = "contain";
            }

            document.getElementById("modality-team-members").after(fotoEquipe);
        }


        document.getElementById("modality-stage").textContent =
            modality.stage;

        document.getElementById("modality-stage-description").textContent =
            modality.stageDescription;


        if (modality.participacaoEmAtualizacao) {
            const secao = document.getElementById("modality-season-name").closest("section");
            const heading = secao.querySelector(".section-heading");
            heading.querySelector("h2").textContent = "Participação";
            heading.querySelector("p").textContent = "Os detalhes da participação estão em atualização.";
            secao.querySelector(".season-details-grid").style.display = "none";
            document.querySelector(".modality-document-section").style.display = "none";
            document.querySelector(".modality-gallery-section").style.display = "none";
            document.querySelector(".previous-seasons-section").style.display = "none";
        }

        /* ==================================================
           DOCUMENTO PDF
        ================================================== */

        const documentName =
            document.getElementById("document-name");

        const documentPlaceholder =
            document.getElementById("document-placeholder");

        const documentViewer =
            document.getElementById("project-pdf-viewer");

        const documentDownload =
            document.getElementById("document-download");


        documentName.textContent = modality.documentName;
        if (modality.code === "CCBB" && !modality.document) {
            const aviso = document.getElementById("document-placeholder");

            if (aviso) {
                aviso.querySelector("h3").textContent = "Documentação";
                aviso.querySelector("p").textContent = "Esta modalidade não possui documentação.";
                "Ainda não tivemos acesso à documentação da nossa participação na Batalha de Robôs do CCBB RJ. Seguimos pesquisando esse material para completar o registro da equipe.";
            }
        }
        if (modality.code === "CoderZ" && !modality.document) {
            const aviso = document.getElementById("document-placeholder");
            if (aviso) {
                aviso.querySelector("h3").textContent = "Documentação em pesquisa";
                aviso.querySelector("p").textContent =
                    "Ainda não tivemos acesso à documentação da CoderZ League Pro de 2023. " +
                    "Seguimos buscando esse material para completar o registro da nossa participação.";
            }
        }
        if (modality.code === "OBR") {
            document.body.classList.add("pagina-obr");
            const secaoDocumento = document.querySelector(
                ".modality-document-section"
            );

            secaoDocumento.querySelector("h2").textContent =
                "Documento da equipe";

            secaoDocumento.querySelector(".section-heading p").textContent =
                "Conheça o banner elaborado pela equipe Laranja Hi-tech para a temporada 2026.";
        }


        if (modality.document) {

            documentPlaceholder.hidden = true;
            documentViewer.hidden = false;
            documentDownload.hidden = false;

            documentViewer.src = modality.document;
            if (modality.code === "FLL") {
                const linkPDF = document.createElement("a");
                linkPDF.href = modality.document;
                linkPDF.target = "_blank";
                linkPDF.rel = "noopener noreferrer";
                linkPDF.className = "document-download";
                linkPDF.textContent = "Abrir PDF da temporada";
                linkPDF.style.marginTop = "12px";

                document.getElementById("modality-season-theme").after(linkPDF);
            }

            documentViewer.title =
                `Documento oficial — ${modality.name}`;

            documentDownload.href = modality.document;

            documentDownload.download =
                modality.code.toLowerCase() + "-documento.pdf";

        } else {

            documentPlaceholder.hidden = false;
            documentViewer.hidden = true;
            documentDownload.hidden = true;

        }


        /* ==================================================
           CONQUISTAS
        ================================================== */

        if (modality.code === "TBR") {
            const cardEquipeAtual = document
                .getElementById("modality-team-name")
                .closest(".season-detail-card");

            const gradeTemporada = cardEquipeAtual.parentElement;
            gradeTemporada.classList.add("temporada-tbr");

            modality.teams.forEach(equipe => {
                const card = document.createElement("article");
                card.className = "season-detail-card";

                const rotulo = document.createElement("span");
                rotulo.className = "season-detail-label";
                rotulo.textContent = "EQUIPE";

                const nome = document.createElement("h3");
                nome.textContent = equipe.name;

                const resultado = document.createElement("p");
                resultado.textContent = equipe.result;

                const foto = document.createElement("img");
                foto.className = "foto-equipe-tbr";
                foto.src = equipe.photo;
                foto.alt = equipe.name;
                foto.loading = "lazy";

                card.append(rotulo, nome, resultado, foto);
                gradeTemporada.insertBefore(card, cardEquipeAtual);
            });

            cardEquipeAtual.remove();

            const secaoDocumentos = document.querySelector(
                ".modality-document-section"
            );

            secaoDocumentos.querySelector("h2").textContent =
                "Documentos das equipes";

            secaoDocumentos.querySelector(".section-heading p").textContent =
                "Conheça os banners elaborados pelas equipes Laranjitos da TBR.";

            const painel = secaoDocumentos.querySelector(".document-panel");
            painel.classList.add("banners-tbr");
            painel.replaceChildren();

            modality.teams.forEach(equipe => {
                const card = document.createElement("article");
                card.className = "banner-equipe-tbr";

                const titulo = document.createElement("h3");
                titulo.textContent = equipe.name;

                const imagem = document.createElement("img");
                imagem.src = equipe.banner;
                imagem.alt = `Banner da equipe ${equipe.name}`;
                imagem.loading = "lazy";

                const link = document.createElement("a");
                link.href = equipe.banner;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.className = "document-download";
                link.textContent = "Abrir banner";

                card.append(titulo, imagem, link);
                painel.append(card);
            });
        }
        const achievementsContainer =
            document.getElementById("modality-achievements");


        const trofeusDaModalidade = (window.TROFEUS || []).filter(
            trofeu => trofeu.modalidade.toUpperCase() === modality.code.toUpperCase()
        );

        if (trofeusDaModalidade.length > 0) {
            achievementsContainer.replaceChildren();

            trofeusDaModalidade.forEach((trofeu, indice) => {
                const card = document.createElement("article");
                card.className = "modality-achievement-card";

                const titulo = document.createElement("strong");
                titulo.textContent = trofeu.provisorio || !trofeu.nome
                    ? (trofeu.tituloConquista || `Troféu ${modality.code} ${String(indice + 1).padStart(2, "0")}`)
                    : trofeu.nome;

                if (trofeu.foto) {
                    const imagem = document.createElement("img");
                    imagem.src = "../" + trofeu.foto;
                    imagem.alt = trofeu.fotoAlt || titulo.textContent;
                    imagem.className = "foto-conquista-fll";
                    card.append(imagem);
                }

                card.append(titulo);

                const detalhes = [trofeu.ano, trofeu.etapa, trofeu.colocacao]
                    .filter(Boolean)
                    .join(" · ");

                if (detalhes) {
                    const texto = document.createElement("p");
                    texto.textContent = detalhes;
                    card.append(texto);
                }

                achievementsContainer.append(card);
            });
        } else if (modality.achievements.length > 0) {

            achievementsContainer.replaceChildren();

            modality.achievements.forEach(function (achievement) {

                const card = document.createElement("article");

                card.className = "modality-achievement-card";


                const icon = document.createElement("span");
                icon.textContent = "🏆";


                const title = document.createElement("strong");
                title.textContent = achievement.title;


                const description = document.createElement("p");
                description.textContent = achievement.description;


                card.append(icon, title, description);

                achievementsContainer.append(card);

            });

        }


        /* ==================================================
           GALERIA
        ================================================== */

        const galleryContainer =
            document.getElementById("modality-gallery");


        if (modality.code === "TBR") {
            galleryContainer.replaceChildren();
            galleryContainer.classList.add("galeria-tbr");

            function criarFotoTbr(arquivo, descricao) {
                const link = document.createElement("a");
                link.className = "galeria-tbr-foto";
                link.href = "../assets/images/modalidades/" + arquivo;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.setAttribute("aria-label", "Ampliar: " + descricao);

                const imagem = document.createElement("img");
                imagem.src = link.href;
                imagem.alt = descricao;
                imagem.loading = "lazy";

                link.append(imagem);
                return link;
            }

            function criarGrupoTbr(categoria, prefixo) {
                const grupo = document.createElement("section");
                grupo.className = "galeria-tbr-grupo";

                const titulo = document.createElement("h3");
                titulo.textContent = "Laranjitos — " + categoria;

                const fotos = document.createElement("div");
                fotos.className = "galeria-tbr-quatro";

                for (let numero = 1; numero <= 4; numero++) {
                    const ordem = String(numero).padStart(2, "0");

                    fotos.append(criarFotoTbr(
                        `${prefixo}-${ordem}.jpeg`,
                        `Registro ${numero} da equipe Laranjitos ${categoria}`
                    ));
                }

                grupo.append(titulo, fotos);
                return grupo;
            }

            const centro = document.createElement("figure");
            centro.className = "galeria-tbr-centro";

            const legenda = document.createElement("figcaption");
            legenda.textContent = "Nossas equipes reunidas";

            centro.append(
                criarFotoTbr(
                    "tbr-equipes-juntas.jpeg",
                    "Equipes Laranjitos Technic e High-tech reunidas"
                ),
                legenda
            );

            galleryContainer.append(
                criarGrupoTbr("Technic", "tbr-technic-galeria"),
                centro,
                criarGrupoTbr("High-tech", "tbr-hitech-galeria")
            );
        } else if (modality.photos.length > 0) {

            galleryContainer.replaceChildren();

            modality.photos.forEach(function (photo) {

                const wrapper = document.createElement("div");

                wrapper.className = "modality-gallery-item";


                const image = document.createElement("img");

                image.src = photo.src;
                image.alt = photo.alt || "Registro da modalidade";

                image.loading = "lazy";


                wrapper.append(image);

                galleryContainer.append(wrapper);

            });

        }


        /* ==================================================
           TEMPORADAS ANTERIORES
        ================================================== */

        const previousSeasonsContainer =
            document.getElementById("previous-seasons");
        if (
            ["FLL", "OBR", "TBR"].includes(modality.code) &&
            modality.previousSeasons.length === 0
        ) {
            const titulo = document.createElement("h3");
            titulo.textContent = "Registros em pesquisa";

            const texto = document.createElement("p");
            texto.textContent =
                `Estamos reunindo fotos e informações das equipes que representaram os Laranjitos nas temporadas anteriores da ${modality.code}.`;

            previousSeasonsContainer.replaceChildren(titulo, texto);
        }

        if (modality.previousSeasons.length > 0) {

            previousSeasonsContainer.replaceChildren();

            modality.previousSeasons.forEach(function (season) {

                const card = document.createElement("article");

                card.className = "previous-season-card";


                const title = document.createElement("strong");

                title.textContent = season.name;


                card.append(title);

                if (season.photo) {
                    const imagem = document.createElement("img");
                    imagem.src = season.photo;
                    imagem.alt = season.photoAlt || season.name;
                    imagem.loading = "lazy";
                    imagem.style.cssText = `
        display: block;
        width: 100%;
        max-width: 320px;
        height: auto;
        margin-top: 12px;
        border-radius: 10px;
    `;
                    card.append(imagem);
                }
                if (season.document) {

                    const link = document.createElement("a");

                    link.href = season.document;
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";

                    link.textContent = "Ver documento →";

                    card.append(link);

                }


                previousSeasonsContainer.append(card);

            });

        }

    }

}
/* ==================================================
   JANELAS DOS PROJETOS
================================================== */

(() => {
    const buttons = document.querySelectorAll(
        '[data-project-open]'
    );

    if (!buttons.length) return;

    let activeModal = null;
    let opener = null;
    let previousOverflow = '';

    function loadProjectPhoto(modal) {
        const image = modal.querySelector('.project-modal-photo');
        const placeholder = modal.querySelector(
            '.project-modal-placeholder'
        );

        if (!image || !placeholder) return;

        const source = image.dataset.src?.trim();

        if (!source || image.getAttribute('src') === source) {
            return;
        }

        image.hidden = true;
        placeholder.hidden = false;

        image.onload = () => {
            image.hidden = false;
            placeholder.hidden = true;
        };

        image.onerror = () => {
            image.hidden = true;
            placeholder.hidden = false;
        };

        image.src = source;
    }

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = document.getElementById(
                button.dataset.projectOpen
            );

            if (!modal || activeModal) return;

            opener = button;
            activeModal = modal;

            previousOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';

            loadProjectPhoto(modal);

            modal.showModal();
            modal.scrollTop = 0;
        });
    });

    document.querySelectorAll('.project-modal').forEach(modal => {
        modal.querySelectorAll('[data-project-close]').forEach(button => {
            button.addEventListener('click', () => {
                modal.close();
            });
        });

        /* Também executa quando o usuário fecha com Esc. */
        modal.addEventListener('close', () => {
            if (activeModal !== modal) return;

            document.body.style.overflow = previousOverflow;
            activeModal = null;

            if (opener?.isConnected) {
                opener.focus({ preventScroll: true });
            }

            opener = null;
        });
    });
})();