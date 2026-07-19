const test = require('node:test');
const assert = require('node:assert/strict');

const { catalog, buildCommand } = require('../server/apps');

test('HaizhuGrok is exposed as a configurable AI application', () => {
  const app = catalog().apps.find((item) => item.id === 'haizhugrok');

  assert.ok(app);
  assert.equal(app.category, 'ai');
  assert.equal(app.kind, 'form');
  assert.equal(app.port, 3000);
  assert.equal(app.statusKey, 'DIR:haizhugrok');
  assert.equal(app.canUninstall, true);
  assert.equal(app.params.find((param) => param.key === 'workers').defaultValue, '2');
});

test('HaizhuGrok command builds a pinned production compose stack', () => {
  const command = buildCommand('haizhugrok', 'install', {
    adminPassword: 'Strong_Admin-2026!',
    workers: '4',
  });

  assert.match(command, /ghcr\.io\/liuhaizhu996\/haizhugrok:2\.0\.1/);
  assert.match(command, /postgres:16-alpine/);
  assert.match(command, /redis:7-alpine/);
  assert.match(command, /GROK2API_STORE_BACKEND: hybrid/);
  assert.match(command, /GROK2API_REQUIRE_SHARED_STORES: "1"/);
  assert.match(command, /"3000:3000"/);
  assert.match(command, /GROK2API_WORKERS=%s/);
  assert.match(command, /'4' > \.env/);
  assert.doesNotMatch(command, /5432:5432|6379:6379/);
});

test('HaizhuGrok deployment parameters are validated server-side', () => {
  assert.throws(
    () => buildCommand('haizhugrok', 'install', { adminPassword: 'short', workers: '2' }),
    /8-128/,
  );
  assert.throws(
    () => buildCommand('haizhugrok', 'install', { adminPassword: 'unsafe password', workers: '2' }),
    /仅支持/,
  );
  assert.throws(
    () => buildCommand('haizhugrok', 'install', { adminPassword: 'Strong_Admin-2026!', workers: '99' }),
    /Worker/,
  );
});

test('HaizhuGrok uninstall removes the isolated stack and data directory', () => {
  const command = buildCommand('haizhugrok', 'uninstall');

  assert.match(command, /docker compose -p haizhugrok down --rmi all -v/);
  assert.match(command, /rm -rf \/home\/docker\/haizhugrok/);
});
