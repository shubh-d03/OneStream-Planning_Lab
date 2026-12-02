<<<<<<< HEAD
const release = 'bisp-onestream-lab-v27';
const files = [
  'index.html',
  'guides/launch.html',
  'guides/learner.html',
  'guides/instructor.html',
  'guides/compatibility.html',
=======
const release = 'bisp-onestream-lab-v26';
const files = [
  'index.html',
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
  'styles/app.css',
  'content/course-settings.js',
  'content/capstone.js',
  'content/curriculum.js',
  'content/lessons.js',
  'content/module-reviews.js',
  'content/orientation.js',
  'content/revenue-fixture.js',
  'content/reference.js',
  'content/resources.js',
  'content/modules/m01/d01.js',
  'content/modules/m01/d02.js',
  'content/modules/m01/d03.js',
  'content/modules/m01/d04.js',
  'content/modules/m01/d05.js',
  'content/modules/m01/review.js',
  'content/modules/m02/d06.js',
  'content/modules/m02/d07.js',
  'content/modules/m02/d08.js',
  'content/modules/m02/d09.js',
  'content/modules/m02/d10.js',
  'content/modules/m02/review.js',
  'content/modules/m03/d11.js',
  'content/modules/m03/d12.js',
  'content/modules/m03/d13.js',
  'content/modules/m03/d14.js',
  'content/modules/m03/d15.js',
  'content/modules/m03/review.js',
  'content/modules/m04/common.js',
  'content/modules/m04/d16.js',
  'content/modules/m04/d17.js',
  'content/modules/m04/d18.js',
  'content/modules/m04/d19.js',
  'content/modules/m04/d20.js',
  'content/modules/m04/review.js',
  'content/modules/m05/common.js',
  'content/modules/m05/d21.js',
  'content/modules/m05/d22.js',
  'content/modules/m05/d23.js',
  'content/modules/m05/d24.js',
  'content/modules/m05/d25.js',
  'content/modules/m05/review.js',
  'content/modules/m06/common.js',
  'content/modules/m06/d26.js',
  'content/modules/m06/d27.js',
  'content/modules/m06/d28.js',
  'content/modules/m06/d29.js',
  'content/modules/m06/d30.js',
  'content/modules/m06/diagnostics.js',
  'content/modules/m06/review.js',
  'src/app.js',
  'src/routes.js',
  'src/progress/store.js',
  'src/progress/capstone.js',
  'src/search/dialog.js',
  'src/search/index.js',
  'src/simulations/revenue.js',
  'src/simulations/dimensions.js',
  'src/simulations/cube-view.js',
  'src/simulations/fundamentals.js',
  'src/simulations/planning-configuration.js',
  'src/simulations/planning-forms.js',
  'src/simulations/financial-planning.js',
  'src/simulations/planning-calculations.js',
  'src/simulations/forecast-calculations.js',
  'src/simulations/forecast-integration.js',
  'src/simulations/course-review.js',
  'src/simulations/review-calculations.js',
  'src/ui/components.js',
  'src/ui/capstone.js',
  'src/ui/capstone-reference.js',
  'src/ui/dom.js',
  'src/ui/lesson.js',
  'src/ui/library.js',
  'src/ui/orientation.js',
  'src/ui/pages.js',
  'src/ui/settings.js',
  'assets/brand/bisp-logo.png',
  'assets/fonts/inter.woff2',
  'assets/fonts/jetbrains-mono.woff2',
  'assets/fonts/inter-OFL.txt',
  'assets/fonts/jetbrains-mono-OFL.txt',
  'assets/illustrations/planning-cycle.svg',
  'assets/illustrations/dimensions-intersection.svg',
  'assets/illustrations/cube-view-layout.svg',
  'assets/illustrations/erp-epm-cycle.svg',
  'assets/illustrations/financial-statements.svg',
  'assets/illustrations/application-navigation.svg',
  'assets/illustrations/data-unit.svg',
  'assets/illustrations/shared-hierarchy.svg',
  'assets/illustrations/metadata-transfer.svg',
  'assets/illustrations/planning-timeline.svg',
  'assets/illustrations/planning-cube.svg',
  'assets/illustrations/workflow-hierarchy.svg',
  'assets/illustrations/submission-process.svg',
  'assets/illustrations/form-eligibility.svg',
  'assets/illustrations/monthly-allocation.svg',
  'assets/illustrations/entity-parameter.svg',
  'assets/illustrations/expense-drivers.svg',
  'assets/illustrations/workforce-movement.svg',
  'assets/illustrations/capex-timing.svg',
  'assets/illustrations/statement-rollforward.svg',
  'assets/illustrations/forecast-horizons.svg',
  'assets/illustrations/data-management-sequence.svg',
  'assets/illustrations/actuals-pipeline.svg',
  'assets/illustrations/calculation-dependencies.svg',
  'assets/illustrations/variance-comparison.svg',
  'assets/illustrations/planning-dashboard.svg',
  'assets/illustrations/quick-view-grid.svg',
  'assets/illustrations/nova-currency.svg',
  'assets/illustrations/nova-migration.svg',
  'assets/illustrations/nova-capstone-flow.svg',
  'assets/illustrations/troubleshooting-flow.svg',
  'resources/planning-readiness.txt',
  'resources/metadata-reference.txt',
  'resources/metadata-recovery-checkpoint.txt',
  'resources/scenario-reference.txt',
  'resources/planning-configuration-checklist.txt',
  'resources/planning-recovery-checkpoint.txt',
  'resources/member-filter-reference.txt',
  'resources/cube-view-report-designs.txt',
  'resources/forms-recovery-checkpoint.txt',
  'resources/nova-planning-assumptions.csv',
  'resources/nova-planning-expected.csv',
  'resources/financial-planning-checkpoint.txt',
  'resources/nova-actuals-q1.csv',
  'resources/nova-actuals-usa-jan.csv',
  'resources/nova-actuals-usa-jan-diagnostic.csv',
  'resources/forecast-integration-checkpoint.txt',
  'resources/excel-add-in-reference.txt',
  'resources/security-currency-migration.txt',
  'resources/capstone-readiness.txt',
  'resources/capstone-submission-checklist.txt',
  'resources/course-revision-guide.txt',
  'resources/nova-actuals-2026.csv',
  'resources/nova-capstone-expected.csv',
  'resources/nova-data-mapping.csv',
  'resources/nova-exchange-rates.csv',
  'resources/nova-forecast-assumptions.csv',
  'resources/nova-metadata-preparation.csv',
  'resources/nova-planning-workbook.xlsx',
  'resources/technical-reference.txt',
];
const scope = self.registration.scope;
const filesByUrl = new Set(files.map(path => new URL(path, scope).href));
const shell = new URL('index.html', scope).href;
const scopePath = new URL(scope).pathname;
const shellPath = new URL(shell).pathname;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(release).then(cache =>
    cache.addAll([...filesByUrl].map(url => new Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('bisp-onestream-lab-') && key !== release)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  url.hash = '';
  const isShell = event.request.mode === 'navigate' && (url.pathname === scopePath || url.pathname === shellPath);
  if (!isShell && !filesByUrl.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(release);
    return await cache.match(isShell ? shell : url.href) ?? fetch(event.request);
  })());
});
