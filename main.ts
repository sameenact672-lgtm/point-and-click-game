// 《午夜灯塔》参赛入口（Node 22，只用标准库）。
//
// 这个仓库交的是一个纯静态的点击解谜游戏：game/ 里是能在桌面浏览器离线打开的
// 网页文件（index.html + 它自己的脚本和样式，不引任何外部资源），screenshots/
// 里是 4 张实拍截图。本文件做的事很简单：把 game/ 和 screenshots/ 原样拷到输出
// 目录，再用工具包自带的 makefun-game 库按输出目录生成 dossier.json——评委读的
// 就是这份清单。输出目录在评委的容器里是 /output，本机自测时用环境变量
// MAKEFUN_OUTPUT_DIR 指到别处：
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// dossier 的口径（文件数、字节上限、截图规格）跟工具包给的参考值保持一致，
// 不在这里放宽：本地先跑一遍能过，交上去才不会被同一套上限拦下。

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// 先把要交的东西摆到输出目录里：游戏本体一份，截图一份（没有截图目录就跳过，
// 后面 buildDossier 会把缺截图这件事说清楚，不用在这里先拦）。
mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// 与工具包参考入口相同的上限：文本总量、截图张数与单张大小、game/ 的文件数
// 与总字节、单个路径的字节数。任何一项超了，buildDossier 都会抛 DossierError。
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('main.ts: dossier.json 已写到 ' + outDir);
} catch (err) {
  // 评委那边看不到这段输出，所以本地这一跑就是唯一读到拒绝原因的机会：
  // 把原因原样打出来并以失败码退出，改完再跑。
  if (err instanceof DossierError) {
    console.error('main.ts: dossier 生成被拒绝：' + err.message);
  } else {
    console.error('main.ts: 出错：' + (err instanceof Error ? err.message : String(err)));
  }
  process.exitCode = 1;
}
