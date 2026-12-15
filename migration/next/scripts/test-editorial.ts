
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { randomBytes } from 'node:crypto';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { access, mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import EmbeddedPostgres from 'embedded-postgres';
import { createLocalReq, getPayload, type Payload } from 'payload';
import sharp from 'sharp';
import { editorialDefaults, editorialTextKeys } from '../src/lib/editorial-defaults';
import { HOME_BANNER_BASE, editorialPages, type EditorialPage, type SlotSpec } from '../src/lib/editorial-fields';

for (const slug of Object.keys(editorialPages) as EditorialPage[]) {
  for (const [slot, spec] of Object.entries(editorialPages[slug].slots) as [string, SlotSpec][]) {
    const defaults = editorialDefaults[slug][slot];
    assert.ok(defaults, slug + '.' + slot);
    for (const key of editorialTextKeys) if (spec[key]) {
      assert.ok(defaults[key]?.trim(), slug + '.' + slot + '.' + key);
      assert.ok(defaults[key]!.length <= (key === 'text' ? 2500 : 150), slug + '.' + slot + '.' + key + ' length');
    }
    for (const key of ['image', 'file', 'mobileImage'] as const) {
      if (key !== 'mobileImage' && spec[key]) assert.ok(defaults[key], slug + '.' + slot + '.' + key);
      if (defaults[key]) await access('public' + defaults[key]);
    }
  }
}

const dir = await mkdtemp(path.join(tmpdir(), 'kemz-editorial-'));
const listen = async (server: ReturnType<typeof createServer>) => {
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  return (server.address() as AddressInfo).port;
};
const allocated = createServer();
const pgPort = await listen(allocated);
await new Promise<void>((resolve, reject) => allocated.close(error => error ? reject(error) : resolve()));
const storage = new Map<string, { bytes: Buffer; type: string }>();
const s3 = createServer(async (req, res) => {
  const key = decodeURIComponent(new URL(req.url!, 'http://127.0.0.1').pathname);
  if (req.method === 'PUT') {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk);
    storage.set(key, { bytes: Buffer.concat(chunks), type: req.headers['content-type'] || 'application/octet-stream' });
    res.setHeader('ETag', '"local-test"');
    res.end();
  } else if (req.method === 'GET' || req.method === 'HEAD') {
    const file = storage.get(key);
    if (!file) return void res.writeHead(404).end();
    res.writeHead(200, { 'Content-Type': file.type, 'Content-Length': file.bytes.length });
    res.end(req.method === 'HEAD' ? undefined : file.bytes);
  } else if (req.method === 'DELETE') {
    storage.delete(key);
    res.writeHead(204).end();
  } else res.writeHead(405).end();
});
const s3Port = await listen(s3);
const password = randomBytes(22).toString('hex');
for (const key of ['DATABASE_CA_CERT', 'SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'SMTP_PASSWORD']) delete process.env[key];
Object.assign(process.env, {
  NODE_ENV: 'production',
  PAYLOAD_SECRET: randomBytes(32).toString('hex'),
  DATABASE_URL: `postgresql://kemz:${password}@127.0.0.1:${pgPort}/postgres`,
  S3_BUCKET: 'kemz-editorial-local', S3_ENDPOINT: `http://127.0.0.1:${s3Port}`, S3_REGION: 'test-1',
  S3_ACCESS_KEY_ID: 'dummy', S3_SECRET_ACCESS_KEY: 'dummy', PUBLIC_SITE_URL: 'http://127.0.0.1:3100',
});
const postgres = new EmbeddedPostgres({
  databaseDir: path.join(dir, 'pg'), user: 'kemz', password, port: pgPort,
  persistent: true, authMethod: 'scram-sha-256', createPostgresUser: false,
  initdbFlags: ['--encoding=UTF8', '--locale=C', '--no-sync'], postgresFlags: ['-h', '127.0.0.1'],
});
let payload: Payload | undefined;
let started = false;
try {
  await postgres.initialise();
  await postgres.start();
  started = true;
  const config = (await import('../src/payload.config')).default;
  payload = await getPayload({ config });
  await payload.db.migrate();
  const adminUser = await payload.create({ collection: 'users', data: {
    role: 'administrator', email: 'admin@example.test', password: randomBytes(24).toString('hex'),
  } });
  const editorPassword = randomBytes(24).toString('hex');
  const editorUser = await payload.create({ collection: 'users', data: {
    role: 'editor', email: 'editor@example.test', password: editorPassword,
  } });
  const editor = await createLocalReq({ user: { ...editorUser, collection: 'users' } }, payload);
  const admin = await createLocalReq({ user: { ...adminUser, collection: 'users' } }, payload);
  for (const slug of Object.keys(editorialPages) as EditorialPage[]) {
    const form = await payload.findGlobal({ slug, req: editor, depth: 0, overrideAccess: false });
    const data = form as unknown as Record<string, Record<string, unknown> | undefined>;
    for (const [slot, spec] of Object.entries(editorialPages[slug].slots) as [string, SlotSpec][]) {
      for (const key of editorialTextKeys) if (spec[key]) {
        assert.equal(data[slot]?.[key], editorialDefaults[slug][slot][key], slug + '.' + slot + '.' + key);
      }
    }
  }
  await payload.updateGlobal({ slug: 'home-editorial', req: editor, overrideAccess: false, data: {
    hero: { title: editorialDefaults['home-editorial'].hero.title },
  } });
  assert.equal((await payload.findGlobal({ slug: 'home-editorial' })).hero?.title ?? null, null, 'unchanged default does not become an override');
  const bin = await sharp({ create: { width: 2200, height: 1100, channels: 3, background: '#315578' } }).jpeg().toBuffer();
  const upload = (sl: Payload, alt?: string) => sl.create({ collection: 'media', req: editor, overrideAccess: false,
    data: { title: 'Пробный снимок', alt }, file: { name: 'local-probe.jpg', mimetype: 'image/jpeg', data: bin, size: bin.length },
  });
  const photo = await upload(payload, 'Пробный снимок завода');
  for (const [size, width] of [['mobile', 480], ['content', 960], ['wide', 1600]] as const) {
    const variant = photo.sizes?.[size];
    assert.equal(variant?.width, width);
    assert.equal(variant?.mimeType, 'image/webp');
    const object = [...storage].find(([name]) => name.endsWith('/' + variant!.filename));
    assert.ok(object);
    assert.equal((await sharp(object[1].bytes).metadata()).format, 'webp');
  }
  await assert.rejects(payload.updateGlobal({ slug: 'home-editorial', overrideAccess: false, data: { hero: { title: 'Anonymous' } } }));
  const withoutAlt = await upload(payload);
  await assert.rejects(payload.updateGlobal({ slug: 'home-editorial', req: editor, overrideAccess: false,
    data: { hero: { image: withoutAlt.id } } }), /альтернативный текст/);
  const pdf = await readFile('public/docs/kemz-privacy-policy.pdf');
  const document = await payload.create({ collection: 'media', req: editor, overrideAccess: false,
    data: { title: 'Пробный PDF' }, file: { name: 'local.pdf', mimetype: 'application/pdf', data: pdf, size: pdf.length },
  });
  await assert.rejects(payload.updateGlobal({ slug: 'home-editorial', req: editor, overrideAccess: false,
    data: { hero: { image: document.id } } }));
  for (const slug of ['home-editorial', 'about-editorial', 'production-editorial'] as const) {
    const page = await payload.updateGlobal({ slug, req: editor, overrideAccess: false, depth: 0,
      data: { hero: { title: 'Изменено редактором', text: 'Локальная проверка', image: photo.id, mobileImage: photo.id } },
    });
    assert.equal(page.hero?.title, 'Изменено редактором');
    assert.equal(page.hero?.mobileImage, photo.id);
    await assert.rejects(payload.findGlobal({ slug, overrideAccess: false }));
  }
  await assert.rejects(payload.delete({ collection: 'media', id: photo.id, req: admin, overrideAccess: false }), /Фото используется/);
  if (process.argv.includes('--standalone') || process.argv.includes('--reuse-build')) {
    if (!process.argv.includes('--reuse-build')) {
      const build = spawn(process.platform === 'win32' ? 'cmd.exe' : 'npm',
        process.platform === 'win32' ? ['/d', '/c', 'npm.cmd run build'] : ['run', 'build'],
        { stdio: 'inherit', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } });
      const [exit] = await once(build, 'exit');
      assert.equal(exit, 0, 'standalone build');
    }
    const allocatedWeb = createServer();
    const webPort = await listen(allocatedWeb);
    await new Promise<void>(resolve => allocatedWeb.close(() => resolve()));
    const site = spawn(process.execPath, ['.next/standalone/server.js'], {
      env: { ...process.env, PORT: String(webPort), HOSTNAME: '127.0.0.1', PUBLIC_SITE_URL: 'http://127.0.0.1:' + webPort }, stdio: 'inherit',
    });
    try {
      const url = `http://127.0.0.1:${webPort}`;
      for (let attempt = 0; ; attempt++) {
        try {
          const ping = await fetch(url);
          await ping.body?.cancel();
          break;
        } catch (error) {
          if (attempt === 59) throw error;
          await new Promise(resolve => setTimeout(resolve, 500));
        }
      }
      const login = await fetch(url + '/api/users/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: editorUser.email, password: editorPassword }),
      });
      assert.equal(login.status, 200);
      const cookie = login.headers.getSetCookie().find(value => value.startsWith('payload-token='))?.split(';')[0];
      assert.ok(cookie);
      const headers = { cookie, 'sec-fetch-site': 'same-origin' };
      const who = await fetch(url + '/api/users/me', { headers });
      assert.equal((await who.json()).user?.id, editorUser.id, 'signed in as editor');
      const adminHome = await fetch(url + '/admin/globals/home-editorial', { headers });
      assert.equal(adminHome.status, 200);
      const htmlAdmin = await adminHome.text();
      assert.ok(!htmlAdmin.includes('NEXT_REDIRECT;replace;/admin/login'), 'authenticated editor form');
      assert.ok(htmlAdmin.includes('Полный цикл на одной площадке: от проектирования до испытаний'), 'prefilled existing copy in the admin form');
      assert.ok(htmlAdmin.includes('/media/generated/production-steel-rotor-v1.webp'), 'fallback photo passed to editor preview');
      if (process.env.KEMZ_TEST_PLAYWRIGHT && process.env.KEMZ_TEST_BROWSER) {
        const { chromium } = await import(pathToFileURL(process.env.KEMZ_TEST_PLAYWRIGHT).href);
        const browser = await chromium.launch({ executablePath: process.env.KEMZ_TEST_BROWSER, headless: true });
        try {
          const context = await browser.newContext();
          await context.addCookies([{ name: 'payload-token', value: cookie.split('=')[1], url }]);
          const page = await context.newPage();
          await page.goto(url + '/admin/globals/home-editorial', { waitUntil: 'domcontentloaded' });
          await page.locator('#field-engineering__text').waitFor();
          assert.equal(await page.locator('#field-engineering__text').inputValue(), editorialDefaults['home-editorial'].engineering.text);
          assert.equal(await page.locator('#field-hero__title').inputValue(), 'Изменено редактором');
          const preview = page.locator('.oj-editorial-media img[src="/media/generated/production-steel-rotor-v1.webp"]');
          await preview.scrollIntoViewIfNeeded();
          await preview.evaluate((img: HTMLImageElement) => img.decode());
          assert.ok(await preview.isVisible());
          const selected = page.getByText('local-probe.jpg', { exact: true }).first();
          await selected.waitFor({ state: 'visible' });
          console.log('PASS: hydrated editor form shows current copy, original photo preview and selected photo');
        } finally {
          await browser.close();
        }
      }
      assert.ok(htmlAdmin.includes('Изменено редактором'), 'saved text is still shown');
      for (const route of ['/', '/about', '/production']) {
        const response = await fetch(url + route);
        assert.equal(response.status, 200, route);
        const html = await response.text();
        assert.match(html, /Изменено редактором/);
        assert.ok(/local-probe[^" ]+\.webp/.test(html), 'optimized image: ' + route);
        assert.ok(!/local-probe\.jpg/.test(html), 'no original: ' + route);
        assert.match(html, /imageSrcSet|imagesrcset/);
      }
      for (const [file, budget, mime] of [
        ['wide.avif', 150000, 'avif'], ['wide.webp', 240000, 'webp'],
        ['mobile-640.avif', 90000, 'avif'], ['mobile-640.webp', 140000, 'webp'],
        ['mobile-830.avif', 110000, 'avif'], ['mobile-830.webp', 170000, 'webp'],
        ['mobile-1024.avif', 155000, 'avif'], ['mobile-1024.webp', 240000, 'webp'],
      ] as const) {
        const packaged = await fetch(url + HOME_BANNER_BASE + '-' + file);
        assert.equal(packaged.status, 200);
        assert.equal(packaged.headers.get('content-type'), 'image/' + mime);
        assert.ok((await packaged.arrayBuffer()).byteLength <= budget);
      }
      console.log('PASS: packaged Next app renders all three editable pages, requests WebP derivatives, serves AVIF defaults within the configured byte budgets');
    } finally {
      if (site.exitCode == null) {
        site.kill();
        await once(site, 'exit');
      }
    }
  }
  console.log('PASS: additive migrations; editor permissions; three page saves; independent mobile image; PDF and missing alt rejected; WebP files 480/960/1600 in isolated S3; media in use cannot be deleted');
} finally {
  if (payload) await payload.destroy();
  await new Promise<void>(resolve => s3.close(() => resolve()));
  if (started) await postgres.stop();
  console.log("Isolated test DB directory:", dir);
}

// End this isolated CLI process after PostgreSQL shutdown; Payload may retain a reconnect timer.
process.exit(0);
