// 배포 뒤 라이브의 캐시 머리글 검사: 첫 화면은 1년 캐시가 아니어야 하고, 첫 화면이 부르는 JS 자산은 1년 캐시여야 한다.
// `node scripts/check-hosting.mjs https://classcade.edutogether.kr`
const base = process.argv[2];
if (!base) throw new Error('검사할 주소를 인수로 준다');
const failures = [];

const check = async (path, cache) => {
  const response = await fetch(base + path);
  const cacheControl = response.headers.get('cache-control') ?? '';
  const ok = response.status === 200 && cache(cacheControl);
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${path} → ${response.status} · ${cacheControl}`);
  if (!ok) failures.push(path);
  // 본문을 끝까지 읽어야 연결이 닫혀 스크립트가 끝난다.
  return response.text();
};

const home = await check('/', (value) => !value.includes('immutable'));
const asset = home.match(/\/assets\/[^"']+\.js/)?.[0];
if (!asset) throw new Error('index.html에서 /assets 스크립트를 찾지 못했다');
await check(asset, (value) => value.includes('immutable'));

if (failures.length) {
  console.error(`::error::캐시 머리글 검사 실패: ${failures.join(', ')}`);
  process.exit(1);
}
