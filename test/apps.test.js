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

test('grokcli2api is exposed as a one-click AI application', () => {
  const app = catalog().apps.find((item) => item.id === 'grokcli2api');

  assert.ok(app);
  assert.equal(app.category, 'ai');
  assert.equal(app.kind, 'form');
  assert.equal(app.port, 8088);
  assert.equal(app.statusKey, 'DIR:grokcli2api-go');
  assert.equal(app.canUninstall, true);
  assert.equal(app.params.find((param) => param.key === 'port').defaultValue, '8088');
  assert.equal(app.params.find((param) => param.key === 'enableAdminApi').defaultValue, '1');
});

test('grokcli2api command uses official deploy script with validated params', () => {
  const command = buildCommand('grokcli2api', 'install', {
    port: '18088',
    enableAdminApi: '1',
    installDir: '/home/docker/grokcli2api-go',
  });

  assert.match(command, /Futureppo\/grokcli2api-go/);
  assert.match(command, /scripts\/deploy\.sh/);
  assert.match(command, /export GROK2API_PORT=18088/);
  assert.match(command, /export ENABLE_ADMIN_API=1/);
  assert.match(command, /INSTALL_DIR='\/home\/docker\/grokcli2api-go'/);
  assert.match(command, /docker compose/);
});

test('grokcli2api deployment parameters are validated server-side', () => {
  assert.throws(
    () => buildCommand('grokcli2api', 'install', { port: 'abc', enableAdminApi: '1', installDir: '/home/docker/grokcli2api-go' }),
    /整数/,
  );
  assert.throws(
    () => buildCommand('grokcli2api', 'install', { port: '70000', enableAdminApi: '1', installDir: '/home/docker/grokcli2api-go' }),
    /1-65535/,
  );
  assert.throws(
    () => buildCommand('grokcli2api', 'install', { port: '8088', enableAdminApi: '9', installDir: '/home/docker/grokcli2api-go' }),
    /管理员 API/,
  );
  assert.throws(
    () => buildCommand('grokcli2api', 'install', { port: '8088', enableAdminApi: '1', installDir: 'relative/path' }),
    /绝对路径/,
  );
});

test('grokcli2api uninstall tears down compose stack and data directory', () => {
  const command = buildCommand('grokcli2api', 'uninstall');

  assert.match(command, /docker compose down --rmi all/);
  assert.match(command, /rm -rf \/home\/docker\/grokcli2api-go/);
});