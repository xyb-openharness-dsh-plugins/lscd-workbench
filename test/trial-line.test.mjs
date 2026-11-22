/* 临床试验线单测：
 * 纯函数三例（相关给分、不相关硬性✕低分、可对照<2 无百分数）+ Workbench.trialMatch 的 total === manifest.recordCount 与 honestyNote 断言
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function loadTrialMatch() {
  const src = readFileSync(join(ROOT, 'prototypes/v0.2/trial-match.js'), 'utf8');
  const win = {};
  new Function('window', src)(win);
  return win.LSCDTrialMatch || win.FHLTrialMatch;
}

test('trial-match 纯函数三例：相关给分、不相关硬性✕低分、可对照<2 无百分数且签名不收靶点', () => {
  const M = loadTrialMatch();
  assert.ok(M, 'window.LSCDTrialMatch 应导出');
  assert.equal(M.items.length, 2, 'items(facts, prefs) 签名只收 2 参数，不收药物靶点');

  // 1) 相关且类型匹配 → 100%，高档
  const rel = M.items({ title: '体外培养自体角膜缘上皮细胞移植（Holoclar/CLET）治疗角膜缘干细胞缺乏症多中心临床试验', studyType: '介入性' }, { type: 'interventional' });
  const relScore = M.score(rel);
  assert.equal(relScore.pct, 100);
  assert.equal(relScore.tier, '高');

  // 2) 不相关且类型不符 → 0%，硬性✕
  const irr = M.items({ title: '糖尿病足溃疡护理观察', studyType: '观察性' }, { type: 'interventional' });
  const irrScore = M.score(irr);
  assert.equal(irrScore.pct, 0);
  assert.ok(irr.some((i) => i.hard && i.state === '✕'), '不相关应触发硬性✕');

  // 3) 可对照 <2（type='all' 时只剩 1 条可对照项 + 1 条 '?' 待确认）→ pct 为 null
  const one = M.items({ title: '角膜缘干细胞缺乏症患者前瞻性长程随访注册研究', studyType: '观察性' }, { type: 'all' });
  const oneScore = M.score(one);
  assert.equal(oneScore.pct, null);
  assert.equal(oneScore.tier, '暂不分层');
});

test('Workbench.trialMatch：total === manifest.recordCount 且带 honestyNote（未核实/需人工核对/快照会过期）', async () => {
  const manifest = JSON.parse(readFileSync(join(ROOT, 'research/lscd/manifest.json'), 'utf8'));
  const { Workbench } = await import(join(ROOT, 'dsh/workbench.js'));
  const root = mkdtempSync(join(tmpdir(), 'lscd-trials-'));
  try {
    const wb = new Workbench({ root });
    const res = wb.trialMatch('');
    assert.equal(res.available, true);
    assert.equal(res.total, manifest.recordCount, 'trialMatch.total 必须等于 manifest.recordCount 全表计数');
    assert.ok(res.honestyNote.includes('未核实') && res.honestyNote.includes('人工核对') && res.honestyNote.includes('过期'), 'honestyNote 三要素齐全');
    wb.close();
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
