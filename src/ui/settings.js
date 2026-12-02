import { callout, pageTitle, panel } from './components.js';
import { button, el } from './dom.js';
import { validateProgress } from '../progress/store.js';

export function settingsPage(store, theme, setTheme, offlineLabel, subscriptions) {
  const themeSelect = el('select', { class: 'input', onchange: event => setTheme(event.target.value) },
    el('option', { value: 'light' }, 'Light'), el('option', { value: 'dark' }, 'Dark'));
  themeSelect.value = theme;
  const feedback = el('p', { class: 'small muted', role: 'status' });
  const file = el('input', { type: 'file', accept: 'application/json,.json' });
  const status = el('p', { role: 'status', class: 'small muted' }, offlineLabel());
  const updateOffline = () => { status.textContent = offlineLabel(); };
  window.addEventListener('lab-offline-change', updateOffline);
  subscriptions.push(() => window.removeEventListener('lab-offline-change', updateOffline));
  const download = button('Export progress', { iconName: 'download', onClick: () => {
    const url = URL.createObjectURL(new Blob([store.export()], { type: 'application/json' }));
    const link = el('a', { href: url, download: 'bisp-onestream-progress.json' });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    feedback.textContent = 'Progress export prepared.';
  } });
  const restore = el('form', { class: 'stack', onsubmit: async event => {
    event.preventDefault();
    const input = file.files[0];
    if (!input) {
      feedback.textContent = 'Choose a progress JSON file.';
      return;
    }
    try {
      if (input.size > 1048576) throw new Error('This progress file exceeds 1 MiB.');
      let data;
      try { data = JSON.parse(await input.text()); }
      catch { throw new Error('This file is not valid JSON.'); }
      validateProgress(data);
      if (!window.confirm('Replace the progress in this browser with the selected file?')) {
        feedback.textContent = 'Restore cancelled.';
        return;
      }
      store.restore(data);
      feedback.textContent = 'Progress restored.';
      file.value = '';
    } catch (error) {
      feedback.textContent = error.message;
    }
  } }, el('label', { class: 'field' }, 'Progress JSON file', file),
  el('button', { type: 'submit', class: 'button' }, 'Restore progress'));
  const resetDialog = el('dialog', { 'aria-labelledby': 'reset-title', 'aria-describedby': 'reset-info' });
  const reset = button('Reset progress…', { onClick: () => resetDialog.showModal() });
  resetDialog.append(el('div', { class: 'stack' },
    el('h2', { id: 'reset-title' }, 'Reset learner progress?'),
    el('p', { id: 'reset-info' }, 'This clears your saved chapters, exercise checks, quiz scores, bookmarks, notes and capstone evidence in this browser. Export a backup first if you want to keep them.'),
    el('div', { class: 'toolbar' },
      el('button', { type: 'button', class: 'button', autofocus: true, onclick: () => resetDialog.close() }, 'Cancel'),
      button('Clear learner progress', { onClick: () => {
        try {
          store.reset();
          feedback.textContent = 'Learner progress cleared.';
        } catch (error) {
          feedback.textContent = error.message;
        }
        resetDialog.close();
      } }))));
  resetDialog.addEventListener('close', () => reset.focus());
  return [
    pageTitle('Settings', 'Adjust your workspace or transfer your learner record to another browser.'),
    panel('Appearance', el('label', { class: 'field' }, 'Theme preference', themeSelect)),
    panel('Learner data', el('p', {}, 'Export a backup of your progress, notes, scores, bookmarks and capstone evidence. Restoring a file replaces the learner record on this browser.'),
      download, restore, reset, resetDialog, feedback),
    panel('Offline availability', status,
      callout('OneStream training environment', 'Live practical work requires the instructor-approved sandbox and client. The available platform and Add-In versions are awaiting confirmation.')),
  ];
}
