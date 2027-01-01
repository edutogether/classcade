// 호스팅 응답 검사: 없는 /assets 주소는 404(1년 캐시 없음), 있는 자산은 1년 캐시, 화면 주소는 index.html.
// 에뮬레이터: `npm run hosting:test` · 라이브: `node scripts/check-hosting.mjs https://classcade.edutogether.kr`
import { readFileSync } from 'node:fs';

const config = JSON.parse(readFileSync(new URL('../firebase.json', import.meta.url), 'utf8'));
const base = process.argv[2] ?? `http://127.0.0.1:${config.emulators.hosting.port}`;
const failures = [];

const check = async (path, status, cache) => {
  const response = await fetch(base + path);
  const cacheControl = response.headers.get('cache-control') ?? '';
  const ok = response.status === status && cache(cacheControl);
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${path} → ${response.status} · ${cacheControl}`);
  if (!ok) failures.push(path);
  // 본문을 끝까지 읽어야 연결이 닫혀 스크립트가 끝난다.
  return response.text();
};

const immutable = (value) => value.includes('immutable');
const notImmutable = (value) => !value.includes('immutable') && !value.includes('31536000');

const home = await check('/', 200, notImmutable);
const asset = home.match(/\/assets\/[^"']+\.js/)?.[0];
if (!asset) throw new Error('index.html에서 /assets 스크립트를 찾지 못했다');

await check(asset, 200, immutable);
await check('/assets/check-missing.js', 404, notImmutable);
await check('/assets/check-missing/deeper.webp', 404, notImmutable);
await check('/check-missing-page', 200, notImmutable);
await check('/?pairing=1', 200, notImmutable);

if (failures.length) {
  console.error(`::error::호스팅 검사 실패: ${failures.join(', ')}`);
  process.exit(1);
}
