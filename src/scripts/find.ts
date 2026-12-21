const finder = document.querySelector<HTMLDialogElement>('.finder')!;
if (finder.showModal) {
  const input = finder.querySelector('input')!;
  const results = finder.querySelector<HTMLElement>('.find-results')!;
  const links = Array.from(results.querySelectorAll('a'));
  const empty = results.querySelector('p')!;
  const normalize = (text: string) => text.toLowerCase().normalize('NFKC').replace(/[-_\s]/g, '');
  const terms = links.map(link => normalize(link.textContent + ' ' + link.dataset.terms));
  let visible = links;
  let selected = 0;

  function highlight(index: number) {
    selected = index;
    links.forEach(link => link.classList.toggle('highlight', link === visible[selected]));
    visible[selected]?.scrollIntoView({ block: 'nearest' });
  }
  function filter() {
    const parts = input.value.split(/\s+/).map(normalize);
    visible = links.filter((link, index) => {
      link.hidden = !parts.every(part => terms[index].includes(part));
      return !link.hidden;
    });
    empty.hidden = visible.length > 0;
    results.scrollTop = 0;
    highlight(0);
  }
  function openFinder() {
    input.value = '';
    finder.showModal();
    input.focus();
    filter();
  }
  document.querySelectorAll<HTMLButtonElement>('[data-find]').forEach(trigger => {
    trigger.hidden = false;
    trigger.addEventListener('click', openFinder);
  });
  if (/Mac|iPhone|iPad/.test(navigator.userAgent)) {
    document.querySelector<HTMLElement>('[data-keys]')!.textContent = '⌘ K';
  }
  document.addEventListener('keydown', event => {
    if (event.isComposing || event.altKey || event.defaultPrevented || document.querySelector('dialog[open]')) return;
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' ||
      event.key === '/' && !(event.target as Element).closest('input, textarea, [contenteditable]')) {
      event.preventDefault();
      openFinder();
    }
  });
  input.addEventListener('input', filter);
  finder.addEventListener('keydown', event => {
    if (event.isComposing || !visible.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const offset = event.key === 'ArrowDown' ? 1 : -1;
      highlight((selected + offset + visible.length) % visible.length);
      if (event.target !== input) visible[selected].focus();
    }
    if (event.target === input && event.key === 'Enter') {
      event.preventDefault();
      visible[selected].click();
    }
  });
  links.forEach(link => {
    link.addEventListener('focus', () => highlight(visible.indexOf(link)));
    link.addEventListener('click', () => finder.close());
  });
  finder.addEventListener('click', event => {
    if (event.target === finder) finder.close();
  });
}
export {};
