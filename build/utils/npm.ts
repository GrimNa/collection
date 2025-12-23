import * as fs from 'node:fs';

interface Version {
  major: number;
  minor: number;
  patch: number;
}

const NPM_EXECUTOR = {
  npm: 'npm',
  pnpm: 'pnpm',
  yarn: 'yarn',
} as const

const VERSION_REGEXP = /^(\d+)\.(\d+)\.(\d+)/;

/** 获取当前 node 版本信息 */
export function nodeVersion(): Version {
  const version = VERSION_REGEXP.exec(process.versions.node);
  return {
    major: parseInt(version![1]),
    minor: parseInt(version![2]),
    patch: parseInt(version![3]),
  }
}

/** 文件中读取 node 版本信息 */
export function nodeVersionFromFile(file: string): Version {
  const raw = fs.readFileSync(file, 'utf8').trim();
  const version = VERSION_REGEXP.exec(raw);
  return {
    major: parseInt(version![1]),
    minor: parseInt(version![2]),
    patch: parseInt(version![3]),
  }
}

/** 检查版本信息是否大于预期版本 */
export function checkNodeVersion(currentVersion: Version, requiredVersion: Version) {
  return currentVersion.major > requiredVersion.major ||
    (currentVersion.major === requiredVersion.major && currentVersion.minor > requiredVersion.minor) ||
    (currentVersion.major === requiredVersion.major && currentVersion.minor === requiredVersion.minor && currentVersion.patch >= requiredVersion.patch);
}

/** 获取 npm 包管理器 */
export function getNpmExecutor(): undefined | keyof typeof NPM_EXECUTOR {
  const npm_execpath = process.env.npm_execpath;
  if (!npm_execpath) return undefined;
  if (npm_execpath.includes(NPM_EXECUTOR.pnpm)) return NPM_EXECUTOR.pnpm;
  if (npm_execpath.includes(NPM_EXECUTOR.npm)) return NPM_EXECUTOR.npm;
  if (npm_execpath.includes(NPM_EXECUTOR.yarn)) return NPM_EXECUTOR.yarn;
  return undefined;
}
