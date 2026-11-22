# BACKLOG 回填 PR 步骤草稿（31 号口径，冻结待授权）

1. `cd ~/Downloads/.github`（确认本地 `.github` 仓工作区干净）
2. `git pull --ff-only origin main`（改 `BACKLOG.md` 前先拉取最新 `main`）
3. 编辑 `BACKLOG.md`：罕见病 R2 表 #26 行「家族性噬血细胞淋巴组织细胞增生症」状态列：
   - 现状态：`| 26 | 家族性噬血细胞淋巴组织细胞增生症 | 151 | T2 | ⬜ 招募中 | 👤🤝📝 |`
   - 改为：`| 26 | 家族性噬血细胞淋巴组织细胞增生症 | 151 | T2 | 🔵 [fhl-workbench](https://github.com/xyb-openharness-dsh-plugins/fhl-workbench) v0.1.0（2026-11-22 认领，小噬宝 PhagoPal，[Issue #95](https://github.com/xyb-openharness-dsh-plugins/.github/issues/95)；M0–M6+D1–D4 全绿、MinerU 六部件全链、装机 0.1.0；V3 真机待人工） | 👤🤝📝 |`
4. 只改状态列与仓库登记，不动其他行
5. `git checkout -b backlog/fhl-status && git commit -am "docs(backlog): mark #26 fhl-workbench in progress" && git push -u origin backlog/fhl-status` → 提 PR 到 `.github` `main`
6. PR 描述引用 issue #95 与 `fhl-workbench` commit
- **已执行**：已创建分支 `backlog/fhl-status` 提交并向 `.github` main 提交 PR #96（https://github.com/xyb-openharness-dsh-plugins/.github/pull/96）。
