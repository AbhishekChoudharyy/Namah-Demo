import gsap from 'gsap';

export const GAP = 15;
const BESIDE = 4 * GAP;
const CLOSE_DELAY = 0.1;

export const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isHidden = el =>
    typeof window !== 'undefined' ? getComputedStyle(el).visibility === 'hidden' : true;

export const urlOf = path => {
    if (typeof document === 'undefined') return path;
    return new URL(path, document.baseURI).href;
};

export const loaded = image =>
    image.decode().catch(error => {
        if (image.complete) {
            if (image.naturalWidth) return;
            throw error;
        }
        return new Promise((resolve, reject) => {
            image.addEventListener('load', resolve, {once: true});
            image.addEventListener('error', () => reject(error), {once: true});
        });
    });

export const pageMargin = () => {
    if (typeof document === 'undefined') return 15;
    const val = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--margin'));
    return Number.isFinite(val) && val > 0 ? val : 15;
};

export const bounds = section => {
    if (typeof window === 'undefined') return {roof: 0, floor: 800};
    const pager = document.querySelector('.pager.is-visible');
    const roof = (pager ? pager.getBoundingClientRect().bottom : 0) + GAP;
    const floor = window.innerHeight - GAP;
    if (!section) return {roof, floor};
    const box = section.getBoundingClientRect();
    return {roof: Math.max(roof, box.top + GAP), floor: Math.min(floor, box.bottom - GAP)};
};

export const setUpHoverCards = ({looks}) => {
    if (typeof document === 'undefined') return () => {};

    const running = new WeakMap();
    let open = null;
    let closeCall = null;
    let pressType = 'mouse';
    let wasOpenOnPress = false;

    const termOf = target => (target instanceof Element ? target.closest('.term') : null);
    const cardOf = term => document.getElementById(term.getAttribute('aria-describedby'));
    const contextOf = term => {
        const section = term.closest('[data-variation]');
        return {
            section,
            block: term.closest('.block'),
            look: looks[section?.dataset.variation || 'focus-pull'],
        };
    };

    document.querySelectorAll('[data-variation]').forEach(section => {
        const lookKey = section.dataset.variation;
        looks[lookKey]?.setup?.(section);
    });

    const place = (term, card, how, section) => {
        const root = document.documentElement;
        const margin = pageMargin();
        const block = card.offsetParent ? card.offsetParent.getBoundingClientRect() : {left: 0, top: 0, width: root.clientWidth, right: root.clientWidth};
        const word = term.getBoundingClientRect();
        const wordCenter = word.left + word.width / 2;
        const screen = bounds();
        const {roof, floor} = bounds(section);

        const fitDown = (ideal, height) =>
            floor - height >= roof
                ? gsap.utils.clamp(roof, floor - height, ideal)
                : gsap.utils.clamp(screen.roof, Math.max(screen.roof, screen.floor - height), ideal);

        if (how === 'over') {
            card.dataset.side = 'over';
            const {offsetWidth: width, offsetHeight: height} = card;
            const left = gsap.utils.clamp(margin, root.clientWidth - margin - width, wordCenter - width / 2);
            const top = fitDown(word.top + word.height / 2 - height / 2, height);
            gsap.set(card, {left: left - block.left, top: top - block.top, transformOrigin: '50% 50%'});
            return 'over';
        }

        if (how === 'cursor' || how === 'self') {
            card.dataset.side = how;
            return how;
        }

        if (how === 'around') {
            card.dataset.side = 'around';
            const {offsetWidth: width, offsetHeight: height} = card;
            const centred = wordCenter - width / 2;
            const fits = width <= root.clientWidth - 2 * margin;
            const left = fits ? gsap.utils.clamp(margin, root.clientWidth - margin - width, centred) : centred;
            const top = word.top + word.height / 2 - height / 2;
            gsap.set(card, {left: left - block.left, top: top - block.top, transformOrigin: '50% 50%'});
            return 'around';
        }

        if (how === 'beside') {
            card.dataset.side = 'beside';
            const {offsetWidth: width, offsetHeight: height} = card;
            if (root.clientWidth - margin - block.right - BESIDE >= width) {
                const top = fitDown(word.top + word.height / 2 - height / 2, height);
                gsap.set(card, {left: block.width + BESIDE, top: top - block.top, transformOrigin: '0% 50%'});
                return 'beside';
            }
        }

        card.dataset.side = '';
        const {offsetWidth: width, offsetHeight: height} = card;
        const above = word.top - GAP - roof;
        const below = floor - word.bottom - GAP;
        const side =
            how === 'below'
                ? below >= height || (above < height && below >= above)
                    ? 'bottom'
                    : 'top'
                : above >= height || (below < height && above >= below)
                  ? 'top'
                  : 'bottom';

        const left = gsap.utils.clamp(margin, root.clientWidth - margin - width, wordCenter - width / 2);
        const top = side === 'top' ? word.top - GAP - height : word.bottom + GAP;

        gsap.set(card, {
            left: left - block.left,
            top: top - block.top,
            transformOrigin: `${wordCenter - left}px ${side === 'top' ? '100%' : '0%'}`,
        });
        card.dataset.side = side;
        return side;
    };

    const run = (card, animation) => {
        running.get(card)?.kill();
        running.set(card, animation);
        if (reducedMotion) animation?.progress(1);
    };

    let pointer = null;
    const handlePointerMove = ev => {
        pointer = ev.pointerType === 'touch' ? null : {x: ev.clientX, y: ev.clientY};
    };
    document.addEventListener('pointermove', handlePointerMove, {passive: true});

    const show = (term, byPointer = false) => {
        closeCall?.kill();
        closeCall = null;
        if (open?.term === term) return;
        if (open) hide();

        const card = cardOf(term);
        if (!card) return;
        const {section, block, look} = contextOf(term);
        if (!look) return;
        look.prepare?.(card, {term, block});
        const side = place(term, card, look.place, section);
        term.classList.add('is-open');
        if (look.hold) card.style.pointerEvents = 'auto';
        open = {term, card, look, side, block, section, pointer: byPointer ? pointer : null};
        run(card, look.open(card, open));
    };

    const hide = () => {
        closeCall?.kill();
        closeCall = null;
        if (!open) return;

        const context = open;
        open = null;
        context.term.classList.remove('is-open');
        context.card.style.pointerEvents = '';
        run(context.card, context.look.close(context.card, context));
    };

    const isOpenArea = el =>
        el instanceof Node && Boolean(open) && (open.term.contains(el) || (open.look.hold && open.card.contains(el)));

    const handlePointerOver = ev => {
        if (ev.pointerType === 'touch') return;
        const term = termOf(ev.target);
        pointer = {x: ev.clientX, y: ev.clientY};
        if (term) show(term, true);
        else if (isOpenArea(ev.target)) {
            closeCall?.kill();
            closeCall = null;
        }
    };

    const handlePointerOut = ev => {
        if (ev.pointerType === 'touch' || !isOpenArea(ev.target) || isOpenArea(ev.relatedTarget)) return;
        closeCall?.kill();
        closeCall = gsap.delayedCall(CLOSE_DELAY, hide);
    };

    const handlePointerDown = ev => {
        const term = termOf(ev.target);
        pressType = ev.pointerType;
        wasOpenOnPress = Boolean(term) && open?.term === term;
        if (!term && !isOpenArea(ev.target)) hide();
    };

    const handleFocusIn = ev => {
        const term = termOf(ev.target);
        if (term) show(term);
    };

    const handleFocusOut = ev => {
        const term = termOf(ev.target);
        if (term && open?.term === term) hide();
    };

    const handleClick = ev => {
        const term = termOf(ev.target);
        if (!term) return;
        ev.preventDefault();
        if (pressType === 'touch' && wasOpenOnPress) hide();
        else show(term);
        pressType = 'mouse';
    };

    const handleKeyDown = ev => {
        if (ev.key === 'Escape') hide();
    };

    let lastWidth = typeof window !== 'undefined' ? window.innerWidth : 0;
    const handleResize = () => {
        if (window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        hide();
    };

    document.addEventListener('pointerover', handlePointerOver);
    document.addEventListener('pointerout', handlePointerOut);
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
        document.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerover', handlePointerOver);
        document.removeEventListener('pointerout', handlePointerOut);
        document.removeEventListener('pointerdown', handlePointerDown);
        document.removeEventListener('focusin', handleFocusIn);
        document.removeEventListener('focusout', handleFocusOut);
        document.removeEventListener('click', handleClick);
        document.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('resize', handleResize);
        closeCall?.kill();
    };
};
