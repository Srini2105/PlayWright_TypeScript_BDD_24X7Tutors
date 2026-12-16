/**
 * Runs the tests in the browser(s) given as the first argument, by setting BROWSER
 * for this run only. Used by the test:firefox, test:webkit and test:all-browsers scripts.
 *
 *   npm run test:firefox
 *   npm run test:firefox -- --grep @smoke     (extra arguments go to playwright test)
 */
import { spawnSync } from 'node:child_process';

const [browser, ...args] = process.argv.slice(2);
if (!browser) {
  console.error('Usage: node scripts/run-browser.ts <chromium|firefox|webkit|all> [playwright test arguments]');
  process.exit(1);
}

const result = spawnSync('npx', ['playwright', 'test', ...args], {
  stdio: 'inherit',
  shell: true, // needed on Windows, where npx is npx.cmd
  env: { ...process.env, BROWSER: browser },
});
process.exit(result.status ?? 1);
