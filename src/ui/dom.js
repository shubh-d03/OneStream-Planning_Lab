const svg = 'http://www.w3.org/2000/svg';
const paths = {
  home: 'M3 10.5 12 3l9 7.5V21H3z M9 21v-7h6v7',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M16 8l-2 6-6 2 2-6z',
  layers: 'm12 3 9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',
  sliders: 'M4 6h5m4 0h7M4 12h10m4 0h2M4 18h3m4 0h9 M9 4v4m5 2v4m-7 2v4',
  grid: 'M3 4h18v16H3z M3 9h18M3 14h18M9 4v16m6-16v16',
  chart: 'M4 3v17h17M8 16v-5m5 5V8m5 8V5',
  repeat: 'M19 8H5l3-3 M5 16h14l-3 3m3-11-3 3M5 16l3-3',
  layout: 'M3 4h18v16H3z M3 9h18M10 9v11',
  flag: 'M5 21V4m0 1h13l-2 4 2 4H5',
  folder: 'M3 6h7l2 2h9v11H3z',
  book: 'M4 4h7a1 1 0 0 1 1 1v15a3 3 0 0 0-3-2H4z M20 4h-7a1 1 0 0 0-1 1v15a3 3 0 0 1 3-2h5z',
  help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M9 9a3 3 0 1 1 4.9 2.3c-1.6 1-1.9 1.4-1.9 2.7m0 3h.01',
  settings: 'M4 7h16M4 17h16 M8 4v6m8 4v6',
  sidebar: 'M3 4h18v16H3z M9 4v16',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zm4.5-2 5 5',
  moon: 'M20.9 13.2a9 9 0 0 1-10.1-10A9 9 0 1 0 20.9 13.2z',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0-5v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4',
  chevron: 'm9 5 7 7-7 7',
  check: 'm5 12 4 4L19 6',
  checkCircle: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm-4-10 3 3 5-6',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-15v5l3 2',
  calendar: 'M3 6h18v15H3z M3 10h18M8 3v5m8-5v5',
  quiz: 'M7 3h10v4H7z M7 5H4v16h16V5h-3m-9 7h8m-8 4h6',
  spark: 'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z',
  target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-5a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0-5h.01',
  close: 'm6 6 12 12M18 6 6 18',
  bookmark: 'M6 4h12v17l-6-4-6 4z',
  download: 'M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4',
  copy: 'M8 8h12v12H8z M16 4H4v12',
  expand: 'M8 4H4v4m12-4h4v4m0 8v4h-4m-12-4v4h4',
  file: 'M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6',
  printer: 'M7 8V4h10v4M6 17H3V9h18v8h-3m-11-3h10v7H7z M17 12h.01',
  note: 'M4 4h16v12l-4 4H4zm12 16v-5h4M8 8h8m-8 4h5',
  circle: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z',
};

export function icon(name) {
  const node = document.createElementNS(svg, 'svg');
  for (const [key, value] of Object.entries({
    viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7',
    'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', class: 'icon',
  })) node.setAttribute(key, value);
  const path = document.createElementNS(svg, 'path');
  path.setAttribute('d', paths[name]);
  node.append(path);
  return node;
}

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2), value);
    else if (value === true) node.setAttribute(key, '');
    else if (value != null && value !== false) node.setAttribute(key, value);
  }
  for (const child of children.flat(Infinity)) {
    if (child != null && child !== false) node.append(child);
  }
  return node;
}

export const button = (label, options = {}) => {
  const { iconName, primary, href, className = '', onClick, ...attrs } = options;
  const kind = href ? 'a' : 'button';
  return el(kind, {
    class: 'button ' + (primary ? 'primary ' : '') + className,
    ...(href ? { href } : { type: 'button' }), ...attrs, onclick: onClick,
  }, iconName && icon(iconName), label);
};

export const iconButton = (label, name, onClick, attrs = {}) =>
  el('button', { class: 'icon-button', type: 'button', title: label, 'aria-label': label, onclick: onClick, ...attrs }, icon(name));
