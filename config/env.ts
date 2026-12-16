/**
 * Layered test configuration.
 *
 * Each setting is read in this order, first match wins:
 *   1. An environment variable (for example set by a CI pipeline)
 *   2. The local .env file (copy .env.example to .env; .env is never committed)
 *   3. The default below
 *
 * Invalid values fail fast with a message that says how to fix them.
 */
import { existsSync } from 'node:fs';

// process.loadEnvFile never overrides variables that are already set,
// so real environment variables always win over the .env file.
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

/** Treats empty values and unresolved CI placeholders such as ${VAR} as "not set". */
function isUsable(value: string | undefined): value is string {
  return value !== undefined && value.trim() !== '' && !value.trim().startsWith('${');
}

export function getSetting(name: string): string | undefined {
  const value = process.env[name];
  return isUsable(value) ? value.trim() : undefined;
}

export function requireSetting(name: string, description: string): string {
  const value = getSetting(name);
  if (value === undefined) {
    throw new Error(
      `${description} is not set. Set the ${name} environment variable, ` +
        'or copy .env.example to .env and fill it in.',
    );
  }
  return value;
}

function getBool(name: string, defaultValue: boolean): boolean {
  const value = getSetting(name);
  if (value === undefined) return defaultValue;
  if (/^(true|1|yes)$/i.test(value)) return true;
  if (/^(false|0|no)$/i.test(value)) return false;
  throw new Error(`${name} must be true or false, but was "${value}".`);
}

function getInt(name: string, defaultValue: number): number {
  const value = getSetting(name);
  if (value === undefined) return defaultValue;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`${name} must be a positive whole number, but was "${value}".`);
  }
  return parsed;
}

function getChoice<T extends string>(name: string, choices: readonly T[], defaultValue: T): T {
  const value = getSetting(name);
  if (value === undefined) return defaultValue;
  const match = choices.find((choice) => choice.toLowerCase() === value.toLowerCase());
  if (match === undefined) {
    throw new Error(`${name} must be one of: ${choices.join(', ')}. It was "${value}".`);
  }
  return match;
}

export const browserNames = ['chromium', 'firefox', 'webkit'] as const;
export type BrowserName = (typeof browserNames)[number];

/** BROWSER: one browser, a comma-separated list, or "all". */
function getBrowsers(): BrowserName[] {
  const value = getSetting('BROWSER');
  if (value === undefined) return ['chromium'];
  if (value.toLowerCase() === 'all') return [...browserNames];
  return value.split(',').map((item) => {
    const match = browserNames.find((name) => name === item.trim().toLowerCase());
    if (match === undefined) {
      throw new Error(`BROWSER must be all, or one or more of: ${browserNames.join(', ')}. It was "${value}".`);
    }
    return match;
  });
}

const traceModes = ['off', 'on', 'retain-on-failure', 'on-first-retry'] as const;
const videoModes = ['off', 'on', 'retain-on-failure'] as const;

export const env = {
  baseUrl: getSetting('BASE_URL') ?? 'https://tuitionhub.tutors24x7.com',
  /** Browsers to run in: Playwright's downloaded Chromium by default. */
  browsers: getBrowsers(),
  headless: getBool('HEADLESS', true),
  viewport: {
    width: getInt('VIEWPORT_WIDTH', 1366),
    height: getInt('VIEWPORT_HEIGHT', 768),
  },
  traceMode: getChoice('TRACE_MODE', traceModes, 'retain-on-failure'),
  videoMode: getChoice('VIDEO_MODE', videoModes, 'off'),
  /** Stops test runs from sending page views to the live site's analytics. */
  blockAnalytics: getBool('BLOCK_ANALYTICS', true),
};
