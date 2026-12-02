import { course } from '../content/course-settings.js';
import { modules } from '../content/curriculum.js';
import { createStore } from './progress/store.js';
import { href, readRoute } from './routes.js';
import { searchDialog } from './search/dialog.js';
import { logo, progressBar } from './ui/components.js';
import { el, icon, iconButton } from './ui/dom.js';
import { chapterPage } from './ui/lesson.js';
import { capstonePage } from './ui/capstone.js';
import { startPage } from './ui/orientation.js';
import { chapterStatus, dashboard, modulePage, printBrand, statistics, supplementalPage } from './ui/pages.js';
import { settingsPage } from './ui/settings.js';
import { glossaryPage, resourcePage, troubleshootingPage } from './ui/library.js';

const root = document.querySelector('#app');
const store = createStore();
const media = matchMedia('(max-width: 840px)');
const layoutKey = 'bisp.onestreamLab.sidebar';
const themeKey = 'bisp.onestreamLab.theme';
const preference = key => {
  try { return localStorage.getItem(key); }
  catch { return null; }
};
function savePreference(key, value) {
  try { localStorage.setItem(key, value); }
  catch { /* Preference is active in this tab even when storage is unavailable. */ }
}

let collapsed = preference(layoutKey) === 'collapsed';
let theme = preference(themeKey) === 'dark' ? 'dark' : 'light';
let drawerOpen = false;
let active = null;
let subscriptions = [];
let previousHash = null;
const positions = new Map();
const groups = new Map();
const sideLinks = [];
const chapterStatusLabels = [];
const offline = { current: 'Preparing the offline copy…' };
history.scrollRestoration = 'manual';

const main = el('main', { class: 'page stack', id: 'main', tabindex: '-1' });
const crumbs = el('nav', { class: 'breadcrumbs', 'aria-label': 'Breadcrumbs' });
const notice = el('p', { class: 'small callout warning', hidden: true, role: 'status' });
const sideProgressValue = el('strong');
const sideProgress = progressBar('Course progress in navigation', 0);
const sideScroll = el('nav', { class: 'sidebar-scroll', 'aria-label': 'Course navigation' });
const header = el('header', { class: 'topbar' });
const workspaceBody = el('div', { class: 'workspace-body' }, header, main);
const toggle = iconButton('Toggle course navigation', 'sidebar', toggleSidebar, { 'aria-controls': 'course-sidebar' });
const closeDrawerButton = iconButton('Close course navigation', 'close', () => closeDrawer(true), { class: 'icon-button drawer-close' });
const sidebar = el('aside', { class: 'sidebar', id: 'course-sidebar' },
  el('div', { class: 'side-brand' },
    el('a', { href: href('dashboard'), 'aria-label': 'BISP Trainings home', title: 'BISP Trainings home' }, logo()),
    el('div', { class: 'side-brand-text' }, el('div', { class: 'side-provider' }, 'BISP Trainings'),
      el('span', { class: 'side-title' }, course.title))),
  closeDrawerButton,
  el('div', { class: 'side-progress' }, el('span', {}, 'Course progress', sideProgressValue), sideProgress),
  sideScroll,
  el('div', { class: 'side-foot' }, navLink('settings', 'Settings', 'settings')));
const scrim = el('div', { class: 'scrim', 'aria-hidden': 'true', onclick: () => closeDrawer(true) });
const workspace = el('div', { class: 'workspace' }, sidebar, workspaceBody, scrim);
const search = searchDialog(changeRoute);
const searchButton = el('button', { type: 'button', class: 'search-button', 'aria-label': 'Search the lab',
  onclick: () => search.open(searchButton) }, icon('search'), el('span', {}, 'Search the lab'), el('kbd', {}, 'Ctrl K'));
const themeButton = iconButton('Switch to dark theme', 'moon', () => setTheme(theme === 'dark' ? 'light' : 'dark'));
const progressLink = el('a', { class: 'icon-button', href: href('progress'), 'aria-label': 'Learning progress', title: 'Learning progress' }, icon('chart'));
header.append(el('div', { class: 'topbar-start' }, toggle, crumbs),
  el('div', { class: 'topbar-actions' }, searchButton, themeButton, progressLink));
root.append(workspace, search.dialog);

function navLink(path, label, name, detail) {
  const link = el('a', { class: 'nav-item', href: href(path), title: label, 'aria-label': label },
    name && icon(name), detail ? detail.number : null,
    el('span', { class: 'nav-label' }, label, detail ? detail.status : null));
  sideLinks.push({ link, path });
  return link;
}

const list = children => el('ul', {}, children.map(child => el('li', {}, child)));

sideScroll.append(
  el('span', { class: 'nav-group-title' }, 'Workspace'),
  list([navLink('dashboard', 'Dashboard', 'home'), navLink('start', 'Start Here', 'compass')]),
  el('span', { class: 'nav-group-title' }, 'Course modules'),
  list(modules.map(module => {
    const label = 'Module ' + module.week + '. ' + module.title;
    const tree = el('ul', { class: 'nav-chapters', id: 'sub-' + module.id, hidden: true },
      el('li', {}, navLink('module/' + module.id, 'Module overview', 'grid')),
      module.chapters.map(item => {
        const status = el('span', { class: 'nav-state' });
        const link = navLink('chapter/' + item.id, item.title, '', {
          number: el('span', { class: 'day-number' }, String(item.day).padStart(2, '0')), status,
        });
        chapterStatusLabels.push({ item, status, link });
        return el('li', {}, link);
      }));
    const control = el('button', { class: 'nav-item nav-group-heading', type: 'button', title: label,
      'aria-label': label, 'aria-controls': tree.id, 'aria-expanded': 'false', onclick: () => {
        const opening = tree.hidden || (collapsed && !media.matches);
        if (collapsed && !media.matches) {
          collapsed = false;
          savePreference(layoutKey, 'expanded');
          updateLayout();
        }
        expand(module.id, opening);
      } }, icon(module.icon), el('span', { class: 'nav-label' }, module.title), icon('chevron'));
    groups.set(module.id, { control, tree });
    return el('div', {}, control, tree);
  })),
  el('span', { class: 'nav-group-title' }, 'Reference'),
  list([
    navLink('capstone', 'Capstone project', 'flag'),
    navLink('resources', 'Resources', 'folder'),
    navLink('glossary', 'Glossary', 'book'),
    navLink('troubleshooting', 'Troubleshooting', 'help'),
  ]));

function expand(id, open) {
  const { tree, control } = groups.get(id);
  tree.hidden = !open;
  control.setAttribute('aria-expanded', String(open));
}

function updateLayout() {
  const mobileOpen = media.matches && drawerOpen;
  workspace.classList.toggle('compact', collapsed && !media.matches);
  workspace.classList.toggle('drawer-open', mobileOpen);
  workspaceBody.inert = mobileOpen;
  document.body.classList.toggle('drawer-lock', mobileOpen);
  toggle.setAttribute('aria-expanded', String(media.matches ? drawerOpen : !collapsed));
  const label = media.matches ? 'Open course navigation' : collapsed ? 'Expand course navigation' : 'Collapse course navigation';
  toggle.setAttribute('aria-label', label);
  toggle.title = label;
}

function closeDrawer(returnFocus) {
  if (!drawerOpen) return;
  drawerOpen = false;
  updateLayout();
  if (returnFocus) toggle.focus();
}

function toggleSidebar() {
  if (media.matches) {
    drawerOpen = !drawerOpen;
    updateLayout();
    if (drawerOpen) closeDrawerButton.focus();
  } else {
    collapsed = !collapsed;
    savePreference(layoutKey, collapsed ? 'collapsed' : 'expanded');
    updateLayout();
  }
}

function setTheme(value) {
  theme = value === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  const name = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  themeButton.title = name;
  themeButton.setAttribute('aria-label', name);
  themeButton.replaceChildren(icon(theme === 'dark' ? 'sun' : 'moon'));
  const themeSelect = main.querySelector('select');
  if (active?.type === 'settings' && themeSelect) themeSelect.value = theme;
  savePreference(themeKey, theme);
}

function updateProgress() {
  const data = statistics(store.state);
  sideProgressValue.textContent = data.ratio + '%';
  sideProgress.value = data.ratio;
  notice.hidden = !store.status;
  notice.textContent = store.status;
  for (const { item, status, link } of chapterStatusLabels) {
    const [label, tone] = chapterStatus(item, store.state);
    status.textContent = label;
    status.dataset.tone = tone;
    link.setAttribute('aria-label', 'Day ' + item.day + ', ' + item.title + ', ' + label);
  }
}

function changeRoute(path, section) {
  if (location.hash === href(path, section)) {
    main.focus({ preventScroll: true });
    return;
  }
  location.hash = href(path, section);
}

function goSection(id, setHash = true) {
  if (!active || active.type !== 'chapter') return;
  const section = document.getElementById(id);
  if (!section || !section.classList.contains('chapter-section')) return;
  if (setHash && location.hash !== href(active.path, id)) {
    positions.set(location.hash, window.scrollY);
    history.pushState(null, '', href(active.path, id));
    previousHash = location.hash;
  }
  markSection(id);
  section.querySelector('h2').focus({ preventScroll: true });
  section.scrollIntoView({ block: 'start' });
}

function markSection(id) {
  for (const link of main.querySelectorAll('[data-section]')) {
    if (link.dataset.section === id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function breadcrumb(route) {
  const items = [['Dashboard', 'dashboard']];
  if (route.type === 'chapter') items.push(['Module ' + route.module.week, 'module/' + route.module.id]);
  if (route.type !== 'dashboard') items.push([route.label, route.path]);
  crumbs.replaceChildren(el('ol', {}, items.map(([label, path], index) => {
    const last = index === items.length - 1;
    return el('li', last ? { 'aria-current': 'page' } : {},
      index > 0 && icon('chevron'),
      last ? el('span', { class: 'crumb-label' }, label) : el('a', { class: 'crumb-label', href: href(path) }, label));
  })));
}

function render(initial = false) {
  if (previousHash !== null) positions.set(previousHash, window.scrollY);
  previousHash = location.hash;
  const route = readRoute(location.hash);
  closeDrawer(false);
  if (!initial && active?.path === route.path && route.type === 'chapter') {
    active = route;
    if (route.section) goSection(route.section, false);
    else {
      markSection(null);
      main.querySelector('h1')?.focus({ preventScroll: true });
      window.scrollTo(0, positions.get(location.hash) ?? 0);
    }
    return;
  }
  for (const unsubscribe of subscriptions) unsubscribe();
  subscriptions = [];
  store.refresh();
  updateProgress();
  active = route;
  if (route.chapter?.available && store.state.lastRoute !== route.chapter.id) {
    store.update(state => { state.lastRoute = route.chapter.id; });
  }
  if (route.module) expand(route.module.id, true);
  for (const { link, path } of sideLinks) {
    if (path === route.path) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (route.type === 'progress') progressLink.setAttribute('aria-current', 'page');
  else progressLink.removeAttribute('aria-current');
  breadcrumb(route);
  document.title = route.type === 'dashboard' ? course.title : route.label + ' | ' + course.title;
  let content;
  switch (route.type) {
    case 'dashboard': content = dashboard(store.state); break;
    case 'start': content = startPage(store); break;
    case 'module': content = modulePage(route.module, store); break;
    case 'chapter': content = chapterPage(route, store, goSection, subscriptions); break;
    case 'capstone': content = capstonePage(store, subscriptions); break;
    case 'resources': content = resourcePage(route.section); break;
    case 'glossary': content = glossaryPage(route.section); break;
    case 'troubleshooting': content = troubleshootingPage(route.section); break;
    case 'settings': content = settingsPage(store, theme, setTheme, () => offline.current, subscriptions); break;
    default: content = supplementalPage(route.type, store);
  }
  main.replaceChildren(printBrand(), notice, ...[content].flat(),
    el('footer', { class: 'page-footer' }, el('span', {}, 'Independent educational resource by BISP Trainings'),
      el('a', { href: href('settings') }, 'Settings')));
  const heading = main.querySelector('h1');
  heading.tabIndex = -1;
  if (!initial) heading.focus({ preventScroll: true });
  if (route.type === 'chapter' && route.section) goSection(route.section, false);
  else window.scrollTo(0, positions.get(location.hash) ?? 0);
}

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.querySelector('h1')?.focus();
});
sidebar.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (drawerOpen && link && link.hash === location.hash) {
    closeDrawer(false);
    main.focus();
  }
});
window.addEventListener('hashchange', () => render());
let printDisclosures = [];
window.addEventListener('beforeprint', () => {
  printDisclosures = [...main.querySelectorAll('.chapter-body details:not([open]):not(.no-print details)')];
  for (const disclosure of printDisclosures) disclosure.open = true;
});
window.addEventListener('afterprint', () => {
  for (const disclosure of printDisclosures) disclosure.open = false;
  printDisclosures = [];
});
media.addEventListener('change', () => { closeDrawer(false); updateLayout(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && drawerOpen) closeDrawer(true);
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
    event.preventDefault();
    if (drawerOpen) closeDrawer(false);
    search.open(searchButton);
  }
  if (event.key === 'Tab' && drawerOpen) {
    const items = [...sidebar.querySelectorAll('a[href], button:not(:disabled)')].filter(node => node.getClientRects().length);
    if (event.shiftKey && document.activeElement === items[0]) {
      event.preventDefault();
      items.at(-1).focus();
    } else if (!event.shiftKey && document.activeElement === items.at(-1)) {
      event.preventDefault();
      items[0].focus();
    }
  }
});

store.subscribe(updateProgress);
updateProgress();
updateLayout();
setTheme(theme);
render(true);

function offlineStatus(message) {
  offline.current = message;
  window.dispatchEvent(new Event('lab-offline-change'));
}
if ('serviceWorker' in navigator && isSecureContext) {
  navigator.serviceWorker.register('./sw.js').then(registration => {
    const ready = () => offlineStatus('This release is available offline on this browser.');
    if (registration.active?.state === 'activated') ready();
    else {
      const watch = worker => worker?.addEventListener('statechange', () => {
        if (worker.state === 'activated') ready();
        if (worker.state === 'redundant' && !registration.active) offlineStatus('The offline copy could not be installed. Reload while connected to try again.');
      });
      watch(registration.installing);
      registration.addEventListener('updatefound', () => watch(registration.installing));
      navigator.serviceWorker.ready.then(ready);
    }
  }).catch(() => offlineStatus('Offline caching is unavailable in this browser session.'));
} else {
  offlineStatus('Use a supported browser on HTTPS or a local HTTP server for offline availability.');
}
