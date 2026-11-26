/* Calendário: usa apenas os dados de calendario-dados.js. */
(() => {
    'use strict';
    const data = window.LARANJITOS_CALENDARIO;
    const byId = id => document.getElementById(id);
    const days = byId('calendar-days');
    if (!data || !days) return;
    const list = byId('upcoming-events');
    const dialog = byId('calendar-dialog');
    const dialogPanel = dialog.querySelector('.calendar-dialog-inner');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const events = [...data.eventos].sort((a, b) => a.inicio.localeCompare(b.inicio));
    // Datas locais, sem conversão de AAAA-MM-DD para UTC.
    const key = date => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
    const parse = value => { const [y, m, d] = value.split('-').map(Number); return new Date(y, m - 1, d, 12); };
    const format = value => parse(value).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
    const range = event => event.inicio === event.fim ? format(event.inicio) : `${format(event.inicio)} a ${format(event.fim)}`;
    const onDay = value => events.filter(event => event.inicio <= value && event.fim >= value);
    const status = event => {
        const today = key(new Date());
        return today < event.inicio ? 'Próximo' : today > event.fim ? 'Encerrado' : 'Em andamento';
    };
    const el = (tag, className, text) => {
        const node = document.createElement(tag);
        node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    };
    let selected = key(new Date());
    let month = parse(selected);
    let opener = null;
    let oldOverflow = '';
    let motion = null;
    let closing = false;

    function openAnimation() {
        motion?.cancel();
        if (reducedMotion.matches || !dialogPanel.animate) return;
        // Anima o card inteiro. O backdrop permanece estável para evitar piscadas.
        motion = dialogPanel.animate([
            { opacity: 0, transform: 'translateY(16px) scale(.985)' },
            { opacity: 1, transform: 'translateY(0) scale(1)' }
        ], { duration: 640, easing: 'cubic-bezier(.22, .68, .3, 1)' });
    }

    function closeDetails() {
        if (!dialog.open || closing) return;
        closing = true;
        if (reducedMotion.matches || !dialogPanel.animate) {
            dialog.close();
            return;
        }
        // Se fechar durante a entrada, continua da aparência atual, sem saltar.
        const current = getComputedStyle(dialogPanel);
        const start = { opacity: current.opacity, transform: current.transform };
        motion?.cancel();
        motion = dialogPanel.animate([
            start,
            { opacity: 0, transform: 'translateY(10px) scale(.985)' }
        ], { duration: 220, easing: 'ease-in', fill: 'forwards' });
        motion.finished.then(() => {
            if (dialog.open) dialog.close();
        }).catch(() => {
            if (closing && dialog.open) dialog.close();
        });
    }

    reducedMotion.addEventListener('change', () => {
        if (!reducedMotion.matches) return;
        motion?.cancel();
        if (closing && dialog.open) dialog.close();
    });

    function openDetails(event, button) {
        if (dialog.open) return;
        const championship = data.campeonatos[event.campeonato];
        byId('calendar-detail-code').textContent = event.campeonato;
        const detailLogo = byId('calendar-detail-logo');
        const logo = window.LARANJITOS_LOGOS?.[event.campeonato.toLowerCase()];
        if (detailLogo) {
            detailLogo.hidden = !logo;
            if (logo) {
                detailLogo.src = logo.src;
                detailLogo.alt = logo.alt;
            } else {
                detailLogo.removeAttribute('src');
                detailLogo.alt = '';
            }
        }
        byId('calendar-detail-title').textContent = event.titulo;
        byId('calendar-detail-name').textContent = championship.nome;
        byId('calendar-detail-summary').textContent = championship.resumo;
        byId('calendar-detail-date').textContent = range(event);
        byId('calendar-detail-place').textContent = event.local;
        byId('calendar-detail-status').textContent = status(event);
        const note = byId('calendar-detail-note');
        note.textContent = event.observacao || '';
        note.hidden = !event.observacao;
        byId('calendar-detail-source').href = event.fonte;
        opener = button;
        oldOverflow = document.body.style.overflow;
        dialog.showModal();
        document.body.style.overflow = 'hidden';
        dialogPanel.scrollTop = 0;
        openAnimation();
    }

    function renderEvents() {
        list.replaceChildren();
        const matches = onDay(selected);
        byId('calendar-selection').textContent = `${format(selected)} · ${matches.length} ${matches.length === 1 ? 'evento' : 'eventos'}`;
        if (!matches.length) {
            list.append(el('p', 'empty-events', 'Nenhuma competição cadastrada para este dia. Escolha uma data com o ponto laranja.'));
            return;
        }
        matches.forEach(event => {
            const card = el('article', 'calendar-event');
            const top = el('div', 'calendar-event-top');
            const brand = el('div', 'calendar-brand');
            const logo = window.LARANJITOS_LOGOS?.[event.campeonato.toLowerCase()];
            if (logo) {
                const image = el('img', 'calendar-competition-logo');
                image.src = logo.src;
                image.alt = ''; // O selo ao lado já identifica a competição.
                image.width = 88;
                image.height = 56;
                image.decoding = 'async';
                brand.append(image);
            }
            brand.append(el('span', 'calendar-badge', event.campeonato));
            top.append(brand, el('span', 'calendar-status', status(event)));
            const button = el('button', 'calendar-action', 'Abrir detalhes →');
            button.type = 'button';
            button.setAttribute('aria-haspopup', 'dialog');
            button.setAttribute('aria-controls', 'calendar-dialog');
            button.setAttribute('aria-label', `Abrir detalhes: ${event.campeonato} — ${event.titulo}`);
            button.addEventListener('click', () => openDetails(event, button));
            card.append(top, el('h4', '', event.titulo), el('p', 'calendar-event-date', range(event)), el('p', 'calendar-event-place', event.local), button);
            list.append(card);
        });
    }

    function renderMonth() {
        days.replaceChildren();
        const year = month.getFullYear();
        const m = month.getMonth();
        const label = month.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
        byId('calendar-month').textContent = label.charAt(0).toUpperCase() + label.slice(1);
        const offset = (new Date(year, m, 1).getDay() + 6) % 7;
        const count = new Date(year, m + 1, 0).getDate();
        for (let i = 0; i < offset; i++) {
            const blank = el('div', 'calendar-empty');
            blank.setAttribute('aria-hidden', 'true');
            days.append(blank);
        }
        for (let day = 1; day <= count; day++) {
            const value = key(new Date(year, m, day, 12));
            const matches = onDay(value);
            const button = el('button', 'calendar-day', day);
            button.type = 'button';
            button.dataset.date = value;
            button.classList.toggle('selected', value === selected);
            button.classList.toggle('today', value === key(new Date()));
            button.classList.toggle('has-event', matches.length > 0);
            button.setAttribute('aria-pressed', String(value === selected));
            if (value === key(new Date())) button.setAttribute('aria-current', 'date');
            button.setAttribute('aria-label', `${format(value)}${matches.length ? `, ${matches.length} evento(s): ${matches.map(e => e.campeonato).join(', ')}` : ''}`);
            button.addEventListener('click', () => {
                selected = value;
                // Preserva o botão e o foco ao selecionar outro dia.
                days.querySelectorAll('button').forEach(item => {
                    item.classList.toggle('selected', item === button);
                    item.setAttribute('aria-pressed', String(item === button));
                });
                renderEvents();
            });
            days.append(button);
        }
        renderEvents();
    }
    function changeMonth(delta) {
        month = new Date(month.getFullYear(), month.getMonth() + delta, 1, 12);
        selected = key(month);
        renderMonth();
    }
    byId('calendar-prev').addEventListener('click', () => changeMonth(-1));
    byId('calendar-next').addEventListener('click', () => changeMonth(1));
    const jump = byId('calendar-next-event');
    const nextEvent = () => events.find(event => event.fim >= key(new Date()));
    jump.hidden = !nextEvent();
    jump.addEventListener('click', () => {
        const next = nextEvent();
        if (!next) return;
        selected = next.inicio < key(new Date()) ? key(new Date()) : next.inicio;
        month = parse(selected);
        renderMonth();
        days.querySelector(`[data-date="${selected}"]`).focus({ preventScroll: true });
    });
    byId('calendar-close').addEventListener('click', closeDetails);
    dialog.addEventListener('cancel', event => {
        event.preventDefault();
        closeDetails();
    });
    // Exige que o gesto comece e termine fora do card (evita fechar ao selecionar texto).
    let outside = false;
    const isOutside = event => {
        const r = dialog.getBoundingClientRect();
        return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
    };
    dialog.addEventListener('pointerdown', event => { outside = isOutside(event); });
    dialog.addEventListener('click', event => { if (outside && isOutside(event)) closeDetails(); outside = false; });
    // O dialog nativo mantém o foco por Tab dentro do card até terminar a saída.
    dialog.addEventListener('close', () => {
        closing = false;
        motion?.cancel();
        motion = null;
        document.body.style.overflow = oldOverflow;
        if (opener?.isConnected) opener.focus({ preventScroll: true });
        opener = null;
    });
    renderMonth();
})();
