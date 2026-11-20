import gsap from 'gsap';
import {GAP, isHidden, urlOf} from './hoverCards.js';
import {FocusPicture} from './gl/focusPicture.js';

const settings = {
    // pulling focus, in seconds, a hand turning the lens: slowly off, slowly home
    duration: 1.4,
    ease: 'expo.out',
    // caught going out of focus, it's pulled straight back
    backEase: 'power2.out',
    // leaving
    closeDuration: 1.4,
    closeEase: 'expo.out',
    // the picture starts centred on its trigger, but no further off sideways than this, as a
    // part of its width
    reach: 0.25,
};

// each card's picture
const pictures = new WeakMap();

// How far off the picture can start, in px: sideways, and up or down to the trigger's line
const reachOf = (picture, block) => {
    const {clientWidth: width, clientHeight: height} = picture.holder;
    const stmt = block.querySelector('.statement');
    const lineHeight = stmt ? parseFloat(getComputedStyle(stmt).lineHeight) : 30;
    return [Math.round(width * settings.reach), Math.round(height / 2 + GAP + lineHeight / 2)];
};

export const focusPull = {
    setup(section) {
        section.querySelectorAll('.card[data-picture]').forEach(card => {
            if (card.querySelector('.focus-pull')) return;
            const box = document.createElement('div');
            box.className = 'focus-pull';
            box.setAttribute('aria-hidden', 'true');
            card.prepend(box);
            pictures.set(card, new FocusPicture(box, urlOf(card.dataset.picture)));
        });
    },
    prepare(card, {block}) {
        const picture = pictures.get(card);
        if (!picture) return;
        picture.fit(...reachOf(picture, block));
    },
    open(card, {term}) {
        const picture = pictures.get(card);
        if (!picture) return;
        const wasHidden = isHidden(card);
        if (wasHidden) {
            // from the trigger: centred on it, as far as the canvas reaches
            const box = picture.holder.getBoundingClientRect();
            const word = term.getBoundingClientRect();
            const [reachX, reachY] = [picture.reachX ?? 0, picture.reachY ?? 0];
            picture.from = {
                x: gsap.utils.clamp(-reachX, reachX, word.left + word.width / 2 - (box.left + box.width / 2)),
                y: gsap.utils.clamp(-reachY, reachY, word.top + word.height / 2 - (box.top + box.height / 2)),
            };
            picture.focus = 0;
            picture.render();
        }
        gsap.set(card, {autoAlpha: 1});
        return gsap.to(picture, {
            focus: 1,
            duration: settings.duration * (wasHidden ? 1 : 1 - picture.focus),
            ease: wasHidden ? settings.ease : settings.backEase,
            onUpdate: () => picture.render(),
        });
    },
    close(card) {
        const picture = pictures.get(card);
        if (!picture) return;
        return gsap
            .timeline()
            .to(picture, {
                focus: 0,
                duration: settings.closeDuration,
                ease: settings.closeEase,
                onUpdate: () => picture.render(),
            })
            .set(card, {autoAlpha: 0});
    },
};
