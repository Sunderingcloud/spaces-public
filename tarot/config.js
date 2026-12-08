// tarot 配置文件（config.js）
// 用法：直接用记事本/编辑器改下面的值，保存后刷新 index.html 即可生效。
// 不需要任何构建工具，不需要联网。

const TAROT_CONFIG = {
  // 是否允许出现逆位牌：true = 允许，false = 全部正位
  ALLOW_REVERSED: true,

  // 逆位概率：0.3 表示每张牌约 30% 概率逆位（0~1 之间）
  // 想更少逆位改成 0.2，想更多改成 0.4；设为 0 则几乎不出现逆位
  REVERSED_RATE: 0.3,

  // 界面语言：目前只支持 'zh'（中文）。改成其他值不会切换语言，请勿修改。
  LANGUAGE: 'zh',

  // 默认牌阵：'single' | 'three' | 'choice' | 'relationship' | 'horseshoe' | 'celtic'
  // single=单张指引，three=三张时间流，choice=二择一，
  // relationship=关系牌阵，horseshoe=马蹄形，celtic=凯尔特十字
  DEFAULT_SPREAD: 'three',

  // 每日一牌：同一天抽到同一张牌（按日期做种子）。改成 false 则每天每次都随机。
  DAILY_SAME_CARD_PER_DAY: true,

  // 历史记录在浏览器 localStorage 里的键名，一般不用改。
  // 改了之后，旧的历史记录将不再显示（相当于清空历史）。
  STORAGE_KEY: 'tarot_readings_v1',

  // 历史记录最多保存条数，超过后最旧的会被删掉
  MAX_HISTORY: 100
};
