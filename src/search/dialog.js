import { href } from '../routes.js';
import { badgeIcon, pill } from '../ui/components.js';
import { el, iconButton } from '../ui/dom.js';
import { searchCourse } from './index.js';

export function searchDialog(onResult) {
  const input = el('input', { class: 'input', type: 'search', placeholder: 'Search chapters, terms and resources', autofocus: true });
  const results = el('ul', { class: 'route-list search-results' });
  const status = el('p', { class: 'small muted', role: 'status' });
  const dialog = el('dialog', { 'aria-labelledby': 'search-title' });
  let opener = null;
  const close = iconButton('Close search', 'close', () => dialog.close());
  dialog.append(el('div', { class: 'stack' },
    el('header', { class: 'dialog-head' }, el('h2', { id: 'search-title' }, 'Search the lab'), close),
    el('label', { class: 'field' }, 'Search the course', input), status, results));
  dialog.addEventListener('close', () => {
    opener?.focus();
    opener = null;
  });

  function update() {
    if (!input.value.trim()) {
      status.textContent = 'Try “Day 1”, “workflow” or “Forecast”.';
      results.replaceChildren();
      return;
    }
    const matches = searchCourse(input.value);
    status.textContent = matches.length ? matches.length + ' result' + (matches.length === 1 ? '' : 's') +
      (matches.length > 30 ? ' · showing the first 30' : '') : 'No results. Try a shorter or different term.';
    results.replaceChildren(...matches.slice(0, 30).map(item =>
      el('li', {}, el('a', {
        class: 'card card-link list-item search-result', href: href(item.path, item.section), onclick: event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          opener = null;
          dialog.close();
          onResult(item.path, item.section);
        },
      }, badgeIcon('file'), el('span', { class: 'list-title' }, el('strong', {}, item.title),
        el('small', {}, item.context), el('small', { class: 'search-preview' }, item.preview)),
      pill(item.kind)))));
  }
  input.addEventListener('input', update);
  return {
    dialog,
    open(trigger) {
      if (dialog.open) return;
      opener = trigger;
      input.value = '';
      update();
      dialog.showModal();
    },
  };
}
