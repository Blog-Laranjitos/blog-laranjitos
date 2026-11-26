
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

            season: "Temporada em atualização",
            theme: "Tema oficial a definir.",

            team: "Equipe em atualização",
            members: "Integrantes serão adicionados.",

            stage: "Em atualização",
            stageDescription:
                "Informações da participação serão adicionadas.",

            document: null,
            documentName: "Documento da temporada FLL",

            achievements: [],
            photos: [],
            previousSeasons: []
        },


        tbr: {
            code: "TBR",
            name: "Torneio Brasil de Robótica",

            description:
                "Acompanhe a trajetória das equipes no Torneio Brasil de Robótica.",

            season: "Temporada em atualização",
            theme: "Tema oficial a definir.",

            team: "Laranjitos",
            members: "Integrantes serão adicionados.",

            stage: "Classificada para a Nacional",
            stageDescription:
                "Conquistou o 1º lugar na etapa regional e garantiu a classificação para a etapa nacional.",

            document: null,
            documentName: "Documento do projeto TBR",

            achievements: [
                {
                    title: "1º lugar na etapa regional",
                    description:
                        "Classificação para a etapa nacional do Torneio Brasil de Robótica."
                }
            ],

            photos: [],
            previousSeasons: []
        },


        obr: {
            code: "OBR",
            name: "Olimpíada Brasileira de Robótica",

            description:
                "Acompanhe as equipes, temporadas, documentos e conquistas da OBR.",

            season: "Temporada em atualização",
            theme: "Informações da temporada a definir.",

            team: "Equipe em atualização",
            members: "Integrantes serão adicionados.",

            stage: "Em atualização",
            stageDescription:
                "Informações da participação serão adicionadas.",

            document: null,
            documentName: "Documento da temporada OBR",

            achievements: [],
            photos: [],
            previousSeasons: []
        },


        febic: {
            code: "FEBIC",
            name: "Feira Brasileira de Iniciação Científica",
            description: "Acompanhe a participação da equipe, as edições e os projetos apresentados na FEBIC.",
            season: "Edição em atualização",
            theme: "Informações da edição serão adicionadas.",
            team: "Equipe em atualização",
            members: "Integrantes serão adicionados.",
            stage: "Em atualização",
            stageDescription: "Informações da participação serão adicionadas.",
            document: null,
            documentName: "Documento do projeto FEBIC",
            achievements: [],
            photos: [],
            previousSeasons: []
        },

        fira: {
            code: "FIRA",
            name: "FIRA",

            description:
                "Acompanhe as equipes, temporadas, documentos e conquistas da FIRA.",

            season: "Temporada em atualização",
            theme: "Informações da temporada a definir.",

            team: "Equipe em atualização",
            members: "Integrantes serão adicionados.",

            stage: "Em atualização",
            stageDescription:
                "Informações da participação serão adicionadas.",

            document: null,
            documentName: "Documento da temporada FIRA",

            achievements: [],
            photos: [],
            previousSeasons: []
        }

    };
    const novasParticipacoes = [
        { chave: "ccbb", sigla: "CCBB", nome: "Centro Cultural Banco do Brasil" },
        { chave: "oba", sigla: "OBA", nome: "Olimpíada Brasileira de Astronomia e Astronáutica" },
        { chave: "fecti", sigla: "FECTI", nome: "Feira de Ciência, Tecnologia e Inovação do Estado do Rio de Janeiro" }
    ];

    for (const { chave, sigla, nome } of novasParticipacoes) {
        modalityData[chave] = {
            code: sigla,
            name: nome,
            description: `Participação da equipe Laranjitos — ${sigla}.`,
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

        document.getElementById("modality-team-members").textContent =
            modality.members;


        document.getElementById("modality-stage").textContent =
            modality.stage;

        document.getElementById("modality-stage-description").textContent =
            modality.stageDescription;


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


        if (modality.document) {

            documentPlaceholder.hidden = true;
            documentViewer.hidden = false;
            documentDownload.hidden = false;

            documentViewer.src = modality.document;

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

        const achievementsContainer =
            document.getElementById("modality-achievements");


        if (modality.achievements.length > 0) {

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


        if (modality.photos.length > 0) {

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


        if (modality.previousSeasons.length > 0) {

            previousSeasonsContainer.replaceChildren();

            modality.previousSeasons.forEach(function (season) {

                const card = document.createElement("article");

                card.className = "previous-season-card";


                const title = document.createElement("strong");

                title.textContent = season.name;


                card.append(title);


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