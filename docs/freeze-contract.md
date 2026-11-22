# Schema 冻结账本 · 0001 / 0002

- `schema/0001_initial.sql`: `c69cfe126299aaf6873d63b4ae112f418d5c24495acf2d7305ee791e9589fc27`
- `schema/0002_app_setting.sql`: `b166bdfaac6882a47e38202195e96bf5144e5eeae3d3c169e468ece140ed9db8`

## 约束
- 0001: 19 张业务表，无判读列（diagnosis/risk_level/stage/分期/疗效类命名 0 命中），更正新增版本，显式 NULL ≠ 0。
- 0002: 1 张应用设置表 `app_setting`，用于持久化数据安全目录。
- 合计：20 张表。
