import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createRequire } from 'node:module';
<<<<<<< HEAD
import { pathToFileURL } from 'node:url';
=======
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
import { chapters, modules } from '../content/curriculum.js';
import { exerciseItems, lessons } from '../content/lessons.js';
import { moduleReviews } from '../content/module-reviews.js';
import { readiness } from '../content/orientation.js';
import { capstoneAssessment, capstoneChecklists, milestones, rubric } from '../content/capstone.js';
import { resourceLibrary } from '../content/resources.js';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.LAB_PLAYWRIGHT ?? 'playwright');
const browser = await chromium.launch({ executablePath: process.env.LAB_CHROME, headless: true });
const origin = new URL(process.env.LAB_URL ?? 'http://127.0.0.1:8000/').href;
const evidencePath = name => process.env.LAB_QA_OUTPUT && join(process.env.LAB_QA_OUTPUT, name);
const widths = [1440, 1024, 768, 600, 390, 320];
<<<<<<< HEAD
const pages = ['dashboard', 'start', 'capstone', 'resources', 'glossary', 'troubleshooting', 'settings', 'progress',
=======
const pages = ['dashboard', 'start', 'capstone', 'resources', 'glossary', 'troubleshooting', 'settings', 'progress', 'components',
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
  ...modules.map(({ id }) => 'module/' + id), ...chapters.map(({ id }) => 'chapter/' + id)];
const state = page => page.evaluate(() => JSON.parse(localStorage.getItem('bisp.onestreamLab.progress')).state);
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', acceptDownloads: true });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  const main = page.locator('#main');
  const errors = [];
  const external = new Set();
  const diagnostics = [];
  const routes = new Set();
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(response.status() + ' ' + response.url()); });
<<<<<<< HEAD
  page.on('request', request => {
    const url = request.url();
    if (!url.startsWith(origin) && !url.startsWith('blob:') && !url.startsWith('file:')) external.add(url);
  });
=======
  page.on('request', request => { if (!request.url().startsWith(origin) && !request.url().startsWith('blob:')) external.add(request.url()); });
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
  async function go(route) {
    await page.goto(origin + '#/' + route);
    await main.locator('h1').waitFor();
    await page.waitForFunction(hash => location.hash === hash, '#/' + route);
    if (!route.includes('?')) await page.waitForFunction(hash =>
<<<<<<< HEAD
      document.querySelector('a[aria-current=page]')?.hash === hash || hash === '#/progress' ||
      Array.from(document.querySelectorAll('a[aria-current=page]')).some(a => a.hash === hash), '#/' + route);
  }
  await go('dashboard');
  if (process.env.LAB_PACKAGE_DIR) {
    const worker = await readFile(join(process.env.LAB_PACKAGE_DIR, 'sw.js'), 'utf8');
    const assets = [...worker.matchAll(/^  '([^']+)',\r?$/gm)].map(([, path]) => path);
    for (const file of assets) {
      const response = await context.request.head(new URL(file, origin).href);
      assert.equal(response.status(), 200, 'Offline asset ' + file + ' must be served');
    }
    const logo = await page.locator('.hero-brand img').evaluate(image => {
      return image.decode().then(() => [image.naturalWidth, image.naturalHeight]);
    });
    assert.deepEqual(logo, [1057, 531]);
    for (const [name, title] of [
      ['launch', 'Installation and launch'], ['learner', 'Learner guide'],
      ['instructor', 'Instructor guide'], ['compatibility', 'Technical compatibility'],
    ]) {
      const response = await page.goto(new URL('guides/' + name + '.html', origin).href);
      assert.equal(response.status(), 200);
      await page.getByRole('heading', { level: 1, name: title }).waitFor();
    }
    await page.goto(pathToFileURL(join(process.env.LAB_PACKAGE_DIR, 'index.html')).href);
    await page.getByRole('heading', { name: 'Launch the OneStream lab' }).waitFor();
    assert.equal(await page.locator('#app').evaluate(node => node.childElementCount), 0);
    await page.getByRole('link', { name: 'Read the installation and launch guide' }).click();
    await page.getByRole('heading', { level: 1, name: 'Installation and launch' }).waitFor();
    console.log('Release: original branding, four guide pages and direct-file launch help');
    await go('dashboard');
  }
=======
      document.querySelector('a[aria-current=page]')?.hash === hash || ['#/components', '#/progress'].includes(hash) ||
      Array.from(document.querySelectorAll('a[aria-current=page]')).some(a => a.hash === hash), '#/' + route);
  }
  await go('dashboard');
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
  const timing = await page.evaluate(() => {
    const navigation = performance.getEntriesByType('navigation')[0];
    const resources = performance.getEntriesByType('resource');
    return { loadMs: Math.round(navigation.loadEventEnd || performance.now()), resources: resources.length,
      encodedBytes: resources.reduce((sum, entry) => sum + entry.encodedBodySize, 0) };
  });
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of pages) {
      await go(route);
      const audit = await main.evaluate(main => {
        const visible = node => node.getClientRects().length && !node.closest('dialog:not([open])');
        const h1 = [...main.querySelectorAll('h1')].filter(visible);
        const ids = [...document.querySelectorAll('[id]')].map(node => node.id);
        const duplicate = ids.filter((id, i) => ids.indexOf(id) !== i);
        const emptyHeads = [...main.querySelectorAll('h1,h2,h3,h4')].filter(node => visible(node) && !node.textContent.trim()).length;
        const unnamed = [...main.querySelectorAll('select,input:not([type=hidden]),textarea')].filter(node =>
          visible(node) && !node.getAttribute('aria-label') && !node.getAttribute('aria-labelledby') && !node.labels?.length).length;
        const missingAlt = [...main.querySelectorAll('img')].filter(node => !node.hasAttribute('alt')).length;
        const headingJumps = [];
        let preceding = 0;
        for (const heading of [...main.querySelectorAll('h1,h2,h3,h4')].filter(visible)) {
          const level = Number(heading.tagName[1]);
          if (level > preceding + 1) headingJumps.push(heading.textContent);
          preceding = level;
        }
        return { h1: h1.length, duplicate, emptyHeads, unnamed, missingAlt, headingJumps,
          overflow: document.documentElement.scrollWidth - innerWidth,
          links: [...document.querySelectorAll('a[href^="#/"]')].map(a => a.hash.slice(2)) };
      });
      audit.links.forEach(route => routes.add(route));
      const { h1, duplicate, emptyHeads, unnamed, missingAlt, headingJumps, overflow } = audit;
      if (h1 !== 1 || duplicate.length || emptyHeads || unnamed || missingAlt || headingJumps.length || overflow > 1) {
        diagnostics.push({ width, route, h1, duplicate, emptyHeads, unnamed, missingAlt, headingJumps, overflow });
      }
      if (process.argv.includes('--scan')) continue;
      if (route.startsWith('chapter/') && width === 1440) {
        const explorer = main.locator('#explore');
        for (const select of await explorer.locator('select:enabled').all()) {
          const options = await select.locator('option').count();
          if (options > 1) await select.selectOption({ index: options - 1 });
        }
        for (const input of await explorer.locator('input[type=number]:enabled').all()) {
          const original = await input.inputValue();
          await input.fill('');
          await input.fill(original);
        }
        for (const button of await explorer.getByRole('button', { name: /reset/i }).all()) {
          if (await button.isEnabled()) await button.click();
        }
      }
    }
  }
  for (const route of routes) {
    const [base, query] = route.split('?');
    assert(pages.includes(base), route);
    if (base.startsWith('chapter/') && query) {
      assert(lessons.get(base.split('/')[1]).sections.some(([id]) => id === new URLSearchParams(query).get('section')), route);
    }
  }
  console.log(JSON.stringify({ timing, routeCount: pages.length, widths, links: routes.size, diagnostics, errors, external: [...external] }));
  if (process.argv.includes('--scan')) {
    await page.setViewportSize({ width: 320, height: 850 });
    await go('chapter/d12');
    if (evidencePath('mobile-scan.png')) await page.screenshot({path:evidencePath('mobile-scan.png')});
  } else {
    assert.deepEqual(diagnostics, []);
    assert.deepEqual(errors, []);
    assert.deepEqual([...external], []);
    await page.setViewportSize({ width: 1440, height: 900 });
    await go('dashboard');
    if (evidencePath('dashboard.png')) await page.screenshot({path:evidencePath('dashboard.png')});
    await go('settings');
    const doReset = () => main.getByRole('button', { name: 'Reset progress…' }).click();
    await doReset();
    await page.keyboard.press('Escape');
    assert(await main.getByRole('button', { name: 'Reset progress…' }).evaluate(el => el === document.activeElement));
    await doReset();
    await page.getByRole('button', { name: 'Clear learner progress' }).click();
    await go('start');
    for (const check of await main.getByRole('checkbox').all()) await check.check();
    assert.equal(Object.values((await state(page)).checklists[readiness.id]).filter(Boolean).length, readiness.items.length);
    console.log('A: Start Here and readiness');
    const d04 = lessons.get('d04');
    await go('chapter/d04');
    const bookmark = main.getByRole('button', { name: 'Bookmark', exact: true });
    await bookmark.click();
    const note = '<b>Nova</b> <script>text only</script>';
    await main.getByLabel('Day 4 notes (saved on this device)').fill(note);
    const secondTab = await context.newPage();
    await secondTab.goto(origin + '#/chapter/d03');
    await secondTab.getByRole('heading', { level: 1 }).waitFor();
    await secondTab.getByLabel('Day 3 notes (saved on this device)').fill('Read this in tab 2');
    await main.getByLabel('Day 4 notes (saved on this device)').fill(note + ' revised');
    assert.equal((await state(page)).notes.d03, 'Read this in tab 2');
    await secondTab.close();
    const visibleChecks = main.locator('#implement input[type=checkbox],#practice input[type=checkbox]');
    for (const check of await visibleChecks.all()) await check.check();
    await main.getByRole('button', { name: 'Mark chapter complete' }).click();
    assert((await state(page)).completed.d04);
    async function grade(assessment, correct = true) {
      const quiz = main.locator('form.assessment');
      for (const question of assessment.questions) {
        if (question.kind === 'number') await quiz.getByRole('spinbutton', {name: question.prompt}).fill(String(question.answer + (correct ? 0 : 1)));
        else {
          const choice = correct ? question.answer : (question.answer + 1) % question.options.length;
          await quiz.locator('input[name="' + assessment.id + '-' + question.id + '"][value="' + choice + '"]').check();
        }
      }
      await quiz.getByRole('button', { name: 'Check answer: ' + assessment.questions[0].prompt, exact: true }).click();
      await quiz.getByText(correct ? 'Correct' : 'Review this answer', { exact: true }).waitFor();
      await quiz.getByRole('button', { name: 'Check answers', exact: true }).click();
    }
    await grade(d04.assessment, false);
    await main.getByRole('button', { name: 'Retry' }).click();
    await grade(d04.assessment);
    assert.deepEqual((await state(page)).assessments[d04.assessment.id], { bestScore: 5, attempts: 2 });
    const url = page.url();
    await page.close();
    const resumed = await context.newPage();
    await resumed.goto(origin + '#/dashboard');
    const continueButton = resumed.getByRole('link', { name: 'Continue learning' });
    assert.equal(await continueButton.getAttribute('href'), '#/chapter/d03');
    await resumed.goto(url);
    await resumed.getByRole('button', { name: 'Chapter completed' }).waitFor();
    assert.equal(await resumed.getByLabel('Day 4 notes (saved on this device)').inputValue(), note + ' revised');
    await resumed.close();
    // Continue with a new page on the original profile to check the saved journey.
    const journey = await context.newPage();
    const m = journey.locator('#main');
    const visit = route => journey.goto(origin + '#/' + route);
    await visit('chapter/d04');
    await m.getByRole('heading', {name:d04.title, level:1}).waitFor();
    await journey.keyboard.press('Control+k');
    const search = journey.getByRole('dialog', {name:'Search the lab'});
    await search.getByRole('searchbox').fill('complete eligible source and target');
    await search.locator('a[href="#/chapter/d22"]').click();
    await m.getByRole('heading', {name:lessons.get('d22').title, level:1}).waitFor();
    await journey.goBack();
    await m.getByRole('heading', {name:d04.title, level:1}).waitFor();
    await journey.goForward();
    await m.getByRole('heading', {name:lessons.get('d22').title, level:1}).waitFor();
    await visit('chapter/d12?section=implement');
    await m.locator('#implement h2').waitFor();
    assert.equal(await m.locator('#implement h2').evaluate(el=>el===document.activeElement), true);
    await visit('chapter/d12');
    await journey.waitForFunction(() => !document.querySelector('[data-section][aria-current]'));
    assert.equal(await m.locator('[data-section][aria-current]').count(), 0);
    console.log('B–E: Practice, close and resume, search and history, quiz feedback and retry, two-tab progress');

    await visit('resources');
    await m.getByRole('heading', { name:'Resources', exact:true }).waitFor();
    for (const entry of resourceLibrary) {
      const downloadEvent = journey.waitForEvent('download');
      await m.locator('a[download][href="' + entry.file + '"]').click();
      const download = await downloadEvent;
      assert.deepEqual(await readFile(await download.path()), await readFile(entry.file));
    }
    await visit('chapter/d14?section=explore');
    const amount = m.getByLabel('Annual target (USD)');
    const allocation = m.locator('.allocation-grid');
    for (const [value, method] of [['0.00','even'], ['0.01','even'], ['0.01','quarter'], ['71,000.99','quarter'], ['999999999.99','quarter']]) {
      await m.getByLabel('Browser allocation method').selectOption(method);
      await amount.fill(value);
      const cents = str => Math.round(Number(str.replaceAll(',', '')) * 100);
      const monthly = await allocation.locator('tbody tr:not(:last-child) td:last-child').allTextContents();
      assert.equal(monthly.length, 12);
      assert.equal(monthly.reduce((total,row)=> total + cents(row),0), cents(value));
    }
    for (const value of ['','-1','1.001','1,00','1000000000']) {
      await amount.fill(value);
      assert.equal(await amount.getAttribute('aria-invalid'), 'true');
      assert.equal(await allocation.getByRole('table').count(), 0);
    }
    await visit('chapter/d12?section=learn');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await m.getByText('Technical explanation', { exact:true }).click();
    const code = m.locator('#learn .code-block').first();
    await code.getByRole('button', {name:'Copy'}).click();
    assert.equal(await journey.evaluate(()=>navigator.clipboard.readText()), await code.locator('code').textContent());
    const enlarge = m.getByRole('button', {name:/Enlarge image:/}).first();
    await enlarge.focus();
    await journey.keyboard.press('Enter');
    await journey.locator('dialog[open] img').waitFor();
    assert(await journey.locator('dialog[open] img').evaluate(img=>img.complete && img.naturalWidth > 0));
    await journey.keyboard.press('Escape');
    await journey.waitForFunction(()=>document.activeElement.getAttribute('aria-haspopup') === 'dialog');
    await visit('chapter/d22?section=explore');
    await m.getByLabel('Which cells are in the complete Forms scope?').selectOption('extra');
    await m.getByRole('button', {name:'Check scope and run'}).click();
    await m.getByText(/^Blocked in the rehearsal/).waitFor();
    await m.getByLabel('Which cells are in the complete Forms scope?').selectOption('clean');
    await m.getByRole('button', {name:'Check scope and run'}).click();
    await m.getByText(/^Copy complete/).waitFor();
    await m.getByRole('button', {name:'Restore Forecast', exact:true}).click();
    await m.getByText(/^Forecast restored/).waitFor();
    await visit('chapter/d23?section=explore');
    await m.getByLabel('Map Entity to').selectOption('NovaUSA');
    await m.getByLabel('Map Product to').selectOption('ProductA');
    await m.getByLabel('Staging case').selectOption('unmapped');
    await m.getByRole('button', {name:'Validate mapping'}).click();
    await m.getByText(/Missing or incorrect mapping for US01 \/ SKU-X/).waitFor();
    await m.getByLabel('Staging case').selectOption('clean');
    await m.getByRole('button', {name:'Validate mapping'}).click();
    await m.getByText(/Browser validation passed. Three rows reconcile to 52,500.00 USD/).waitFor();
    console.log('F: 29 downloads, allocation bounds, clipboard and diagram enlargement');

    await visit('settings');
    const backupEvent = journey.waitForEvent('download');
    await m.getByRole('button', {name:'Export progress'}).click();
    const backup = await readFile(await (await backupEvent).path());
    const upload = (buffer) => m.getByLabel('Progress JSON file').setInputFiles({name:'progress.json', mimeType:'application/json',buffer});
    await upload(Buffer.from('{"schemaVersion":98}'));
    await m.getByRole('button', {name:'Restore progress'}).click();
    await m.getByText('Choose a version 1 progress file for this course.').waitFor();
    await upload(backup);
    journey.once('dialog', dialog=>dialog.dismiss());
    await m.getByRole('button', {name:'Restore progress'}).click();
    await m.getByText('Restore cancelled.').waitFor();
    await m.getByRole('button', {name:'Reset progress…'}).click();
    await journey.getByRole('button', {name:'Clear learner progress'}).click();
    assert.deepEqual((await state(journey)).notes, {});
    journey.once('dialog', dialog=>dialog.accept());
    await m.getByRole('button', {name:'Restore progress'}).click();
    await m.getByText('Progress restored.').waitFor();
    assert.deepEqual(await state(journey), JSON.parse(backup).state);
    await m.getByLabel('Theme preference').selectOption('dark');
    await journey.reload();
    assert.equal(await m.getByLabel('Theme preference').inputValue(),'dark');
    console.log('G: Valid, invalid and cancelled transfer, reset and theme persistence');

    const imported = JSON.parse(backup);
    for (const [id, lesson] of lessons) {
      imported.state.completed[id] = new Date('2026-12-02T00:00:00.000Z').toISOString();
      for (const exercise of [lesson.exercise, lesson.challenge].filter(record => record && !record.optional))
        imported.state.checklists[exercise.id] = Object.fromEntries(exerciseItems(exercise).map(item=>[item.id,true]));
    }
    for (const [id, review] of moduleReviews) imported.state.checklists[review.id] = Object.fromEntries(review.items.map(item=>[item.id,true]));
    await upload(Buffer.from(JSON.stringify(imported)));
    journey.once('dialog', dialog=>dialog.accept());
    await m.getByRole('button', {name:'Restore progress'}).click();
    await m.getByText('Progress restored.').waitFor();
    await visit('module/m01');
    await m.getByText(/^Module 1 complete\./).waitFor();
    await visit('chapter/d30?section=knowledge');
    const final = lessons.get('d30').assessment;
    for (const q of final.questions) {
      if (q.kind === 'number') await m.getByRole('spinbutton', {name:q.prompt}).fill(String(q.answer));
      else await m.locator('input[name="' + final.id + '-' + q.id + '"][value="' + q.answer + '"]').check();
    }
    await m.getByRole('button', {name:'Check answers', exact:true}).click();
    assert.equal((await state(journey)).assessments[final.id].bestScore, final.questions.length);
    await visit('capstone');
    await m.getByLabel('Evidence mode').selectOption('rehearsal');
    const stageNodes = await m.locator('.capstone-milestone').all();
    assert.equal(stageNodes.length,milestones.length);
    for (const [i, node] of stageNodes.entries()) {
      await node.locator(':scope > summary').click();
      for (const check of await node.getByRole('checkbox').all()) await check.check();
      await node.getByRole('textbox').first().fill('Verified rehearsal evidence for ' + milestones[i].title);
    }
    for (const check of await m.locator(':is(section):has(> h2:text-is("Prerequisites and training files")), :is(section):has(> h2:text-is("Validation and handover"))').getByRole('checkbox').all()) await check.check();
    await m.getByLabel('Concise solution handover').fill('Baseline restored after browser rehearsal.');
    await m.getByText('Coursework and capstone submission recorded').waitFor();
    const capstoneRecords = (await state(journey)).checklists;
    assert(capstoneChecklists.every(group => group.items.every(item => capstoneRecords[group.id][item.id])));
    for (const q of capstoneAssessment.questions) await m.getByRole('spinbutton', {name:q.prompt}).fill(String(q.answer));
    await m.getByRole('button', {name:'Check answers', exact:true}).click();
    for (const item of rubric) await m.getByLabel(item.title + ' score').fill(String(item.max));
    await m.getByLabel('Instructor reviewer or reference').fill('QA rehearsal reviewer');
    await m.getByLabel('Review date').fill('2026-12-02');
    await m.getByRole('button', {name:'Record instructor review'}).click();
    await m.getByText('An instructor review is recorded for this submission.').waitFor();
    await journey.pdf({path:evidencePath('capstone.pdf'), format:'A4'});
    console.log('H: Module completion, Day 30 final assessment, six capstone milestones, rubric and printable summary');

    await journey.setViewportSize({width:600,height:850});
    const toggle = journey.getByRole('button', {name:'Open course navigation'});
    await toggle.focus();
    await journey.keyboard.press('Enter');
    assert.equal(await toggle.getAttribute('aria-expanded'),'true');
    await journey.getByRole('button', {name:/Module 3\./}).click();
    await journey.getByRole('link', {name:/Day 12, /}).click();
    await m.getByRole('heading', {name:lessons.get('d12').title,level:1}).waitFor();
    assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    if (evidencePath('split.png')) await journey.screenshot({path:evidencePath('split.png')});
    await journey.setViewportSize({width:320,height:800});
    await visit('chapter/d25?section=explore');
    await m.getByLabel('Measure', {exact:true}).selectOption('zero');
    await m.getByText(/Percentage unavailable because the comparator is zero/).waitFor();
    assert.equal(await journey.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
    if (evidencePath('variance.png')) await journey.screenshot({path:evidencePath('variance.png')});
    await visit('chapter/d04');
    await journey.pdf({path:evidencePath('lesson.pdf'), format:'A4'});
    await journey.waitForFunction(async ()=>Boolean(navigator.serviceWorker.controller) &&
      (await caches.keys()).some(key => key.startsWith('bisp-onestream-lab-v')));
    await context.setOffline(true);
    await visit('resources?section=nova-planning-workbook');
    await journey.reload();
    await m.getByRole('heading', {name:'Resources',exact:true}).waitFor();
    const offline = journey.waitForEvent('download');
    await m.getByRole('link', {name:/Nova training datasets workbook/}).click();
    assert.deepEqual(await readFile(await (await offline).path()), await readFile('resources/nova-planning-workbook.xlsx'));
<<<<<<< HEAD
    if (process.env.LAB_PACKAGE_DIR) {
      await journey.goto(new URL('guides/learner.html', origin).href);
      await journey.getByRole('heading', {level:1,name:'Learner guide'}).waitFor();
      await journey.getByRole('link', {name:'Open Start Here'}).click();
      await m.getByRole('heading', {level:1,name:'Start Here',exact:true}).waitFor();
    }
=======
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
    console.log('I–J: Keyboard navigation in split view, chart on narrow mobile, lesson print and offline workbook');
  }
} finally {
  await browser.close();
}
