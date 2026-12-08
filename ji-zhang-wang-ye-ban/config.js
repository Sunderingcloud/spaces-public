// 记账网页版 · 静态备份快照（config.js）
// 数据来源：live 空间 ji-zhang-wang-ye-ban（web_static，客户端静态页，无服务端动作）
// 与云端版 ji-zhang（fullstack）的 2026-12 数据，2026-12-04 20:29 读出。
// 用法：直接用记事本/编辑器改下面的值，保存后刷新 index.html 即可生效。
// 不需要任何构建工具，不需要联网。

const JI_ZHANG_WEB_CONFIG = {
  // 快照月份
  MONTH: '2026-12',

  // 快照时间（备份轮次）
  SNAPSHOT_AT: '2026-12-04 20:29',

  // live 空间状态：2026-12-04 晚用户改要云同步（换手机也能看到），
  // 网页版数据只能存本机浏览器、做不到真云同步，用户选云同步后网页版已取消/中断，
  // 全部功能改回并入云端版记账空间（slug ji-zhang）。本目录为取消前一刻的静态导出原版。
  STATUS: 'cancelled-merged-into-ji-zhang',

  // 云端版 ji-zhang 2026-12 读出：账户 0 个、收支记录 0 条、预算 0 条（空账本）
  // 字段：id、date（YYYY-MM-DD）、type（income 收入 / expense 支出）、amount（元）、category、note
  TRANSACTIONS: [],

  // 字段：month、category（null 为当月总预算）、amount（元）
  BUDGETS: [],

  // 账户（云端版 listaccounts 读出：0 个）
  ACCOUNTS: []
};
