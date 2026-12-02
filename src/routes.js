import { modules, chapters } from '../content/curriculum.js';

export const staticRoutes = {
  dashboard: 'Dashboard',
  start: 'Start Here',
  capstone: 'Capstone project',
  resources: 'Resources',
  glossary: 'Glossary',
  troubleshooting: 'Troubleshooting',
  settings: 'Settings',
  progress: 'Learning progress',
<<<<<<< HEAD
=======
  components: 'Component preview',
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
};

export function readRoute(hash) {
  const raw = hash === '' ? '/dashboard' : hash.slice(1);
  const [base, params = ''] = raw.split('?');
  const path = base.replace(/^\//, '');
  const [type, id, extra] = path.split('/');
  const section = new URLSearchParams(params).get('section');
  if (!id && !extra && Object.hasOwn(staticRoutes, type) && path === type) {
    return { type, label: staticRoutes[type], path, section };
  }
  if (type === 'module' && id && !extra && path === type + '/' + id) {
    const module = modules.find(item => item.id === id);
    if (module) return { type, label: 'Module ' + module.week, module, path };
  }
  if (type === 'chapter' && id && !extra && path === type + '/' + id) {
    const chapter = chapters.find(item => item.id === id);
    if (chapter) return { type, label: 'Day ' + chapter.day, module: modules.find(item => item.id === chapter.moduleId), chapter, section, path };
  }
  return { type: 'missing', label: 'Page unavailable', path: 'missing' };
}

export const href = (path, section) => '#/' + path + (section ? '?section=' + encodeURIComponent(section) : '');
