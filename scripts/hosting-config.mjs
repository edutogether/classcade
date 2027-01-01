// 빌드 뒤에 firebase.deploy.json을 만든다: firebase.json + «지금 있는 자산 이름»에만 거는 1년 캐시.
// `/assets/**`로 걸면 Hosting이 404에도 그 헤더를 붙여, 배포 직후 옛 주소의 오류 응답이 1년 남는다.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const config = JSON.parse(readFileSync(new URL('firebase.json', root), 'utf8'));
const files = readdirSync(new URL(`${config.hosting.public}/assets/`, root), { withFileTypes: true });
const names = files.map((entry) => {
  // 하위 폴더나 glob 문법 문자가 생기면 아래 한 줄 glob이 조용히 어긋나므로 빌드를 멈춘다.
  if (!entry.isFile() || !/^[\w.-]+$/.test(entry.name)) throw new Error(`자산 이름을 처리할 수 없다: ${entry.name}`);
  return entry.name;
});
if (!names.length) throw new Error('assets가 비어 있다');

config.hosting.headers.push({
  source: `/assets/@(${names.join('|')})`,
  headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
});
writeFileSync(new URL('firebase.deploy.json', root), `${JSON.stringify(config, null, 2)}\n`);
console.log(`firebase.deploy.json: 1년 캐시 자산 ${names.length}개`);
