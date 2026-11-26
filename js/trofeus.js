/* A apresentação lê os mesmos dados na página inicial e na galeria. */
(() => {
    const grid = document.getElementById('trophy-grid');
    if (!grid) return;
    const records = Array.isArray(window.TROFEUS) ? window.TROFEUS : [];
    // Resolve fotos a partir da raiz do projeto, inclusive abrindo index.html diretamente.
    const root = new URL('../', document.currentScript.src);
    const status = document.getElementById('trophy-status');
    const filters = document.getElementById('trophy-filters');
    const text = value => String(value ?? '').trim() || 'A informar';
    const make = (tag, className, content) => {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (content !== undefined) el.textContent = content;
        return el;
    };
    function photo(record, className) {
        const box = make('div', className);
        const placeholder = make('div', 'trophy-placeholder');
        const icon = make('span', '', '🏆');
        icon.setAttribute('aria-hidden', 'true');
        placeholder.append(icon, make('span', '', 'Foto a adicionar'));
        box.append(placeholder);
        if (record.foto) {
            const img = make('img');
            img.alt = record.fotoAlt || `Troféu: ${text(record.nome)}`;
            img.loading = 'lazy';
            img.addEventListener('load', () => { placeholder.hidden = true; });
            img.addEventListener('error', () => { img.remove(); placeholder.hidden = false; });
            img.src = new URL(record.foto, root).href;
            box.append(img);
        }
        return box;
    }
  /* ==================================================
   BALÃO DE INFORMAÇÕES
================================================== */

const balloon = make('section', 'trophy-balloon');

balloon.id = 'trophy-balloon';
balloon.hidden = true;

balloon.setAttribute('role', 'dialog');
balloon.setAttribute('aria-labelledby', 'trophy-detail-title');

const surface = make('div', 'trophy-balloon-surface');
const top = make('div', 'trophy-dialog-top');

const close = make('button', 'trophy-close', 'Fechar ×');
close.type = 'button';
close.setAttribute('aria-label', 'Fechar informações do troféu');

top.append(
    make('span', 'section-eyebrow', 'DETALHES DA CONQUISTA'),
    close
);

const content = make('div', 'trophy-detail-content');

const layout = make('div', 'trophy-balloon-layout');
const team = make('aside', 'trophy-team');
team.setAttribute('aria-label', 'Foto da equipe vencedora');
layout.append(content, team);
surface.append(top, layout);
balloon.append(surface);
document.body.append(balloon);

let opener = null;
let positionFrame = null;

function closeBalloon(restoreFocus = true) {
    if (balloon.hidden) return;

    const previousButton = opener;

    balloon.hidden = true;
    opener = null;

    if (previousButton) {
        previousButton.setAttribute('aria-expanded', 'false');
        previousButton.classList.remove('is-selected');

        if (restoreFocus && previousButton.isConnected) {
            previousButton.focus({ preventScroll: true });
        }
    }
}

function positionBalloon() {
    if (balloon.hidden || !opener) return;

    const photoElement =
        opener.querySelector('.trophy-image') || opener;

    const photoRect = photoElement.getBoundingClientRect();
    const buttonRect = opener.getBoundingClientRect();

    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight;

    const margin = 16;
    const gap = 14;

    const width = Math.min(380, viewportWidth - margin * 2);

    balloon.style.width = `${width}px`;

    const height = balloon.getBoundingClientRect().height;

    let left;
    let topPosition;
    let side;

    const fitsRight =
        photoRect.right + gap + width <= viewportWidth - margin;

    const fitsLeft =
        photoRect.left - gap - width >= margin;

    if (viewportWidth > 640 && fitsRight) {
        side = 'right';
        left = photoRect.right + gap;
    } else if (viewportWidth > 640 && fitsLeft) {
        side = 'left';
        left = photoRect.left - gap - width;
    } else {
        side = 'below';

        left = photoRect.left + photoRect.width / 2 - width / 2;

        left = Math.max(
            margin,
            Math.min(left, viewportWidth - width - margin)
        );
    }

    if (side === 'below') {
        topPosition = buttonRect.bottom + gap;

        const arrowX = Math.max(
            24,
            Math.min(
                photoRect.left + photoRect.width / 2 - left,
                width - 24
            )
        );

        balloon.style.setProperty('--arrow-x', `${arrowX}px`);
    } else {
        topPosition = Math.max(
            margin,
            Math.min(
                photoRect.top,
                viewportHeight - height - margin
            )
        );

        const arrowY = Math.max(
            24,
            Math.min(
                photoRect.top + photoRect.height / 2 - topPosition,
                height - 24
            )
        );

        balloon.style.setProperty('--arrow-y', `${arrowY}px`);
    }

    balloon.dataset.side = side;

    balloon.style.left = `${left + window.scrollX}px`;
    balloon.style.top = `${topPosition + window.scrollY}px`;
}

function open(record, button) {
    /* Clicar novamente no mesmo troféu fecha o balão. */
    if (!balloon.hidden && opener === button) {
        closeBalloon();
        return;
    }

    closeBalloon(false);

    opener = button;

    opener.setAttribute('aria-expanded', 'true');
    opener.classList.add('is-selected');

    content.replaceChildren();
    const teamPhoto = photo({
        foto: record.fotoEquipe,
        fotoAlt: record.fotoEquipeAlt || `Equipe vencedora: ${text(record.equipe)}`
    }, 'trophy-team-photo');
    const placeholder = teamPhoto.querySelector('.trophy-placeholder');
    placeholder.querySelector('span:first-child').textContent = '👥';
    placeholder.querySelector('span:last-child').textContent = 'Foto da equipe a adicionar';
    team.replaceChildren(
        make('h3', 'trophy-team-title', 'Equipe vencedora'),
        teamPhoto,
        make('p', 'trophy-team-name', text(record.equipe))
    );

    const heading = make('h2', '', text(record.nome));
    heading.id = 'trophy-detail-title';

    content.append(heading);

    if (record.provisorio) {
        content.append(
            make(
                'p',
                'trophy-notice',
                'Modelo de cadastro — informações pendentes.'
            )
        );
    }

    const people = Array.isArray(record.integrantes)
        ? record.integrantes.join(', ')
        : record.integrantes;

    const details = make('dl', 'trophy-details');

    const fields = [
        ['Equipe', record.equipe],
        ['Quem ganhou', people],
        ['Modalidade', record.modalidade],
        ['Ano', record.ano],
        ['Competição', record.competicao],
        ['Etapa', record.etapa],
        ['Categoria da premiação', record.categoria],
        ['Colocação', record.colocacao]
    ];

    fields.forEach(([label, value]) => {
        const row = make('div');

        row.append(
            make('dt', '', label),
            make('dd', '', text(value))
        );

        details.append(row);
    });

    content.append(
        details,
        make('h3', '', 'A história deste troféu'),
        make('p', 'trophy-description', text(record.descricao))
    );

    balloon.hidden = false;
    surface.scrollTop = 0;

    positionBalloon();

    close.focus({ preventScroll: true });
}

close.addEventListener('click', () => closeBalloon());

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !balloon.hidden) {
        event.preventDefault();
        closeBalloon();
    }
});

document.addEventListener('pointerdown', event => {
    if (balloon.hidden) return;

    const insideBalloon = balloon.contains(event.target);
    const insideButton = opener?.contains(event.target);

    if (!insideBalloon && !insideButton) {
        closeBalloon(false);
    }
});

/* Permite continuar navegando pela página com Tab. */
document.addEventListener('focusin', event => {
    if (balloon.hidden) return;

    if (
        !balloon.contains(event.target) &&
        !opener?.contains(event.target)
    ) {
        closeBalloon(false);
    }
});

function schedulePosition() {
    if (balloon.hidden || positionFrame !== null) return;

    positionFrame = requestAnimationFrame(() => {
        positionFrame = null;
        positionBalloon();
    });
}

window.addEventListener('resize', schedulePosition);

window.addEventListener(
    'scroll',
    schedulePosition,
    { passive: true }
);
    function render(modality = 'all') {
        closeBalloon(false);
        grid.replaceChildren();
        const visible = records.filter(record => modality === 'all' || String(record.modalidade).toLowerCase() === modality);
        status.textContent = visible.length ? `${visible.length} ${visible.length === 1 ? 'card disponível' : 'cards disponíveis'}.` : 'Nenhum troféu cadastrado nesta modalidade.';
        const notice = document.querySelector('.achievements-section .trophy-notice');
        notice.hidden = !records.some(record => record.provisorio);
        notice.textContent = 'Acervo em preparação. Cards marcados como modelo são espaços reservados, não conquistas cadastradas.';
        visible.forEach(record => {
            const card = make('article', 'trophy-card');
            const button = make('button', 'trophy-open');
            button.type = 'button';
            button.setAttribute('aria-haspopup', 'dialog');
            button.setAttribute('aria-controls', 'trophy-balloon');
            button.setAttribute('aria-expanded', 'false');
            button.setAttribute('aria-label', `Ver detalhes: ${text(record.nome)} — ${text(record.modalidade)}`);
            const cover = photo(record, 'trophy-image');
            cover.append(make('small', '', text(record.modalidade)));
            const body = make('div', 'trophy-content');
            body.append(make('span', 'trophy-category', record.provisorio ? 'MODELO • DADOS PENDENTES' : text(record.modalidade)));
            body.append(make('h3', '', text(record.nome)), make('p', '', `${record.ano || 'Ano a informar'} • ${record.colocacao || 'Colocação a informar'}`));
            body.append(make('span', 'trophy-cta', 'Ver detalhes →'));
            button.append(cover, body);
            button.addEventListener('click', () => open(record, button));
            card.append(button);
            grid.append(card);
        });
    }
    filters.addEventListener('click', e => {
        const button = e.target.closest('[data-filter]');
        if (!button) return;
        filters.querySelectorAll('button').forEach(item => {
            item.classList.toggle('active', item === button);
            item.setAttribute('aria-pressed', String(item === button));
        });
        render(button.dataset.filter);
    });
    render();
})();
