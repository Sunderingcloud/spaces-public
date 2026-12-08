# 记账空间（静态备份快照）

收支记账空间（live slug: `ji-zhang`），2026-12-04 首次出现在空间清单里，当日纳入备份。

## 当前数据（2026-12-04，从空间读出，与空间计数一致）

- 2026-12 收支记录 0 条、预算 0 条（live 空间新建不久，尚未记账）
- 资金账户 2 个：微信、支付宝，各期初 10000 元（2026-12-04 21:30 新建）
- 历史月份未逐月拉取：首次备份只覆盖当月；如后续月份有数据，按月补 config.js

## 文件

- `index.html` — 静态快照页（按 config.js 渲染收支、预算与明细）
- `config.js` — 数据（`JI_ZHANG_CONFIG`：TRANSACTIONS / BUDGETS）
- `README.md` — 本说明

## 说明

- live 空间是 fullstack（服务端记账：addtransaction / listtransactions / setbudget / listbudgets 等），本静态版只保存已读出的数据，不含服务端行为；新增/修改请在 live 空间操作，下次备份时同步。
- 静态页设计为简洁记账页，未与 live 设计逐像素比对（新建空间首次备份）；live 设计如有定制样式，后续备份时再对齐。
- 总首页（live `zong-shou-ye`，本地根目录 `index.html`）目前仍为 6 张卡片，记账尚未上总首页；总首页加上记账卡片后，本备份再同步。
