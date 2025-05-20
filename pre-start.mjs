import { execSync } from 'child_process';
import fs from 'fs';

const lockFiles = [
  'pnpm-lock.yaml',
  'yarn.lock',
  'package-lock.json'
];

let lockFile = lockFiles.find((f) => fs.existsSync(f));
if (!lockFile) lockFile = 'pnpm-lock.yaml';

try {
  // note: use a normal single-quoted string here, not backticks
  const output = execSync('git log -1 --pretty=format:"%h"').toString();
  fs.writeFileSync('.git-version', output + '\n');
} catch (e) {
  fs.writeFileSync('.git-version', 'unknown\n');
}
