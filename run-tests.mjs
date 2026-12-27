import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const wsEntry = new URL('../server/node_modules/ws/wrapper.mjs', import.meta.url);
if (!fs.existsSync(wsEntry)) {
  console.error('TEST SETUP ERROR: dependency ws belum tersedia / folder server/node_modules/ws tidak lengkap.');
  console.error('Jalankan: npm run test:install');
  console.error('Perintah ini memasang dependency server dari server/package-lock.json, lalu jalankan ulang npm test.');
  process.exit(2);
}
const result = spawnSync(process.execPath, ['--test'], {
  cwd: new URL('..', import.meta.url),
  stdio: 'inherit',
});
process.exit(result.status ?? 1);
