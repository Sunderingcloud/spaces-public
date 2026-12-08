// 记账空间 · 静态备份快照（config.js）
// 数据来源：live 空间 ji-zhang 的 exportbackup / listaccounts / listtransactions / listbudgets（2026-12），2026-12-04 21:34 读出。
// 用法：直接用记事本/编辑器改下面的值，保存后刷新 index.html 即可生效。
// 不需要任何构建工具，不需要联网。

const JI_ZHANG_CONFIG = {
  // 快照月份
  MONTH: '2026-12',

  // 快照时间（备份轮次）
  SNAPSHOT_AT: '2026-12-04 21:34',

  // 资金账户（live 空间 exportbackup 读出：2 个，2026-12-04 21:30-21:31 新建）
  // 字段：id、name、initialBalance（元，期初余额）
  ACCOUNTS: [
    { id: 1, name: '微信', initialBalance: 10000 },
    { id: 2, name: '支付宝', initialBalance: 10000 }
  ],

  // 当月收支记录（live 空间 2026-12 读出：0 条）
  // 字段：id、date（YYYY-MM-DD）、type（income 收入 / expense 支出）、amount（元）、category、note
  TRANSACTIONS: [],

  // 当月预算（live 空间 2026-12 读出：0 条）
  // 字段：month、category（null 为当月总预算）、amount（元）
  BUDGETS: []
};
