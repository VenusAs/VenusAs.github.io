import { desk, panelIds, type PanelId } from '../data/showcase';

const shell = document.querySelector<HTMLElement>('.workspace')!;
const main = shell.querySelector('main')!;
const cover = shell.querySelector<HTMLElement>('#cover')!;
const enter = cover.querySelector<HTMLAnchorElement>('.cover-enter')!;
const rail = shell.querySelectorAll<HTMLAnchorElement>('[data-tab]');
const language = shell.querySelector<HTMLAnchorElement>('.language-switch')!;
const path = shell.querySelector<HTMLElement>('[data-location]')!;
const resize = shell.querySelector<HTMLButtonElement>('.window-resize')!;
const decks = new Map<string, ReturnType<typeof setupCollection>>();
let activePanel: PanelId = 'about';

function setHash(id: string, replace = false) {
  const hash = id === 'cover' ? '' : '#' + id;
  if (location.hash !== hash) {
    if (replace) history.replaceState(null, '', hash);
    else history.pushState(null, '', hash || location.pathname + location.search);
  }
  language.href = language.dataset.to + hash;
}

function setupCollection(section: HTMLElement) {
  const deck = section.querySelector<HTMLElement>('.deck')!;
  const cards = Array.from(deck.querySelectorAll<HTMLElement>('[data-card]'));
  const dots = Array.from(deck.querySelectorAll<HTMLButtonElement>('[data-go]'));
  const modes = section.querySelectorAll<HTMLButtonElement>('[data-mode]');
  const counter = deck.querySelector<HTMLElement>('[data-current]');
  const status = deck.querySelector<HTMLElement>('[data-announcement]')!;
  const controls = deck.querySelector<HTMLElement>('.deck-controls')!;
  const size = cards.length;
  let index = 0;
  let list = false;

  function render() {
    cards.forEach((card, i) => {
      let distance = i - index;
      if (distance > size / 2) distance -= size;
      if (distance < -size / 2) distance += size;
      card.dataset.offset = String(distance);
      const inactive = !list && distance !== 0;
      // Leave the exposed edge clickable, but skip inactive links with Tab.
      for (const el of card.children) (el as HTMLElement).inert = inactive;
      if (inactive) card.setAttribute('aria-hidden', 'true');
      else card.removeAttribute('aria-hidden');
      dots[i].setAttribute('aria-pressed', String(i === index));
    });
    if (counter) counter.textContent = String(index + 1).padStart(2, '0');
    status.textContent = (index + 1) + ' / ' + size + ' · ' + cards[index].dataset.title;
    const tone = getComputedStyle(cards[index]).getPropertyValue('--tone').trim();
    section.style.setProperty('--highlight', tone || 'var(--accent)');
    section.classList.toggle('list-view', list);
    modes.forEach(mode => mode.setAttribute('aria-pressed', String((mode.dataset.mode === 'list') === list)));
    controls.hidden = list;
  }

  function select(i: number, updateUrl = true) {
    const moveFocus = cards[index].contains(document.activeElement);
    index = (i + size) % size;
    if (moveFocus) dots[index].focus({preventScroll: true});
    render();
    if (updateUrl) setHash(cards[index].id, true);
  }
  modes.forEach(button => button.addEventListener('click', () => {
    list = button.dataset.mode === 'list';
    render();
  }));
  dots.forEach((dot, i) => dot.addEventListener('click', () => select(i)));
  deck.querySelector('.deck-prev')!.addEventListener('click', () => select(index - 1));
  deck.querySelector('.deck-next')!.addEventListener('click', () => select(index + 1));
  cards.forEach((card, i) => {
    card.addEventListener('click', () => {
      if (!list && i !== index) select(i);
    });
  });

  // Observe horizontal swipes without stopping native scroll or image panning.
  let origin: { x: number; y: number; pointerId: number } | null = null;
  let suppressClick = false;
  const surface = deck.querySelector<HTMLElement>('.deck-cards')!;
  surface.addEventListener('pointerdown', event => {
    suppressClick = false;
    if (list || event.pointerType === 'mouse' || !event.isPrimary || (event.target as Element).closest('dialog')) {
      origin = null;
      return;
    }
    origin = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  });
  // End horizontal gestures here. A browser fling would consume the next tap.
  surface.addEventListener('touchmove', event => {
    if (!origin || !event.cancelable || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const dx = Math.abs(touch.clientX - origin.x);
    if (dx > 9 && dx > Math.abs(touch.clientY - origin.y) * 1.35) event.preventDefault();
  }, { passive: false });
  surface.addEventListener('pointercancel', () => { origin = null; });
  surface.addEventListener('pointerup', event => {
    if (!origin || event.pointerId !== origin.pointerId) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    origin = null;
    if (Math.abs(dx) < 38 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
    suppressClick = true;
    select(index + (dx < 0 ? 1 : -1));
  });
  surface.addEventListener('click', event => {
    if (!suppressClick || !event.detail) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, true);

  section.querySelector<HTMLElement>('.view-switch')!.hidden = false;
  render();
  return {
    show(id: string) {
      const target = cards.findIndex(card => card.id === id);
      if (target !== -1) list = false;
      select(target === -1 ? 0 : target, false);
    },
    navigate(key: string) {
      if (list) return;
      const keys: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: size - 1 };
      if (!(key in keys)) return;
      const focusDot = dots.includes(document.activeElement as HTMLButtonElement);
      select(keys[key]);
      if (focusDot) dots[index].focus({preventScroll:true});
      return true;
    },
  };
}

function route(focus = false) {
  const id = location.hash.slice(1);
  const target = document.getElementById(id);
  const panel = target?.closest<HTMLElement>('[data-panel]')?.id as PanelId | undefined;
  const onCover = !panel;
  shell.toggleAttribute('data-cover', onCover);
  cover.hidden = !onCover;
  if (onCover && shell.classList.contains('expanded')) expand(false);
  activePanel = panel && panelIds.includes(panel) ? panel : 'about';
  main.querySelectorAll<HTMLElement>('[data-panel]').forEach(section => {
    section.hidden = onCover || section.id !== activePanel;
  });
  rail.forEach(link => {
    if (link.dataset.tab === activePanel) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  path.textContent = desk.en.tabs[activePanel].toLowerCase();
  language.href = language.dataset.to + (panel ? location.hash : '');
  decks.get(activePanel)?.show(id);
  if (focus) main.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Only the explicit cover action gets the full entrance. Shared links and
// history navigation keep their immediate response.
function enterOverview() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    route(true);
    return;
  }
  const reveal = () => {
    route(true);
    if (location.hash !== '#about') return;
    const ease = 'cubic-bezier(.2,.75,.22,1)';
    function arrive(selector: string, from: string, delay: number, duration: number, stagger = 0) {
      shell.querySelectorAll(selector).forEach((element, index) => {
        element.animate(
          [{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }],
          { duration, delay: delay + stagger * index, easing: ease, fill: 'backwards' },
        );
      });
    }
    arrive('.display-window', 'translateY(14px) scale(.986)', 0, 465);
    arrive('.rail, .command-bar', 'translateY(8px)', 55, 400);
    arrive('.intro-text, #system-heading', 'translateY(9px)', 85, 445);
    arrive('.decision-node.input', 'translateX(-9px)', 125, 350, 32);
    arrive('.inbound', 'scaleX(0)', 210, 285, 24);
    arrive('.decision-core', 'scale(.94)', 230, 390);
    arrive('.outbound', 'scaleX(0)', 305, 280, 24);
    arrive('.decision-node.output', 'translateX(-8px)', 350, 350, 32);
    arrive('.case-notes', 'translateY(6px)', 390, 390);
  };
  if (document.startViewTransition && !cover.querySelector('[data-slow-frame]')) document.startViewTransition(reveal);
  else reveal();
}

main.querySelectorAll<HTMLElement>('[data-collection]').forEach(section => decks.set(section.id, setupCollection(section)));
shell.classList.add('interactive');
route();
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.metaKey || event.altKey || event.shiftKey || event.ctrlKey || event.button !== 0) return;
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link) return;
  const id = link.hash.slice(1);
  if (id === 'main-content') {
    event.preventDefault();
    main.focus({preventScroll:true});
    return;
  }
  if (id !== 'cover' && !document.getElementById(id)?.closest('[data-panel]')) return;
  event.preventDefault();
  setHash(id);
  if (link === enter) enterOverview();
  else route(!link.closest('.rail'));
});
window.addEventListener('popstate', () => route());
window.addEventListener('hashchange', () => route());

function expand(value: boolean) {
  shell.classList.toggle('expanded', value);
  resize.setAttribute('aria-pressed', String(value));
  resize.title = (value ? resize.dataset.restore : resize.dataset.expand)!;
  resize.setAttribute('aria-label', resize.title);
  window.scrollTo({ top: 0, behavior: 'instant' });
}
resize.hidden = false;
resize.addEventListener('click', () => expand(!shell.classList.contains('expanded')));
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.isComposing || document.querySelector('dialog[open]')) return;
  if (event.key === 'Escape' && shell.classList.contains('expanded')) {
    expand(false);
    resize.focus();
    return;
  }
  if ((event.target as Element).closest('input, textarea, [contenteditable], #scene')) return;
  if (!cover.hidden && event.key === 'Enter' && !event.repeat && !(event.target as Element).closest('a, button')) {
    event.preventDefault();
    enter.click();
    return;
  }
  if (decks.get(activePanel)?.navigate(event.key)) event.preventDefault();
});

const copy = shell.querySelector<HTMLButtonElement>('.copy-button')!;
if (navigator.clipboard) {
  copy.hidden = false;
  const label = copy.querySelector('span')!;
  const initial = label.textContent;
  let timeout: number;
  copy.addEventListener('click', async () => {
    const address = shell.querySelector<HTMLAnchorElement>('.contact-email')!;
    try {
      await navigator.clipboard.writeText(address.textContent!.trim());
      label.textContent = copy.dataset.success!;
    } catch {
      window.getSelection()?.selectAllChildren(address);
      label.textContent = copy.dataset.failure!;
    }
    clearTimeout(timeout);
    timeout = window.setTimeout(() => { label.textContent = initial; }, 2400);
  });
}
