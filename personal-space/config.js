/* 个人空间 配置文件
 * 用法：直接用文本编辑器打开本文件，改下面的值，保存后刷新 index.html 即可生效。
 * 不需要安装任何东西，不需要联网，不需要后端。
 * 注意：这是原“未来规划解惑”项目的改版，文件夹名 future-planning 暂未改，
 * 但页面已是新的个人空间（白蓝 Apple 风，画像 / 心理 / 健康 / 规划 / 指引五个标签页）。
 */

// 是否在祖师卡片和指引输出里显示“代表著作 / 思想来源”一栏。
// true 显示，false 隐藏。建议保持 true，便于核对出处。
window.PS_CONFIG = {
  SHOW_SOURCES: true,

  // 界面语言：目前只提供 'zh'（中文）。留作以后扩展用，不要改成别的值。
  LANGUAGE: 'zh',

  // 是否在页面顶部常驻显示危机求助提示。强烈建议保持 true，不要关闭。
  SHOW_CRISIS_NOTE: true,

  // 本地存储的键名。改了它，旧的画像、测评、访谈、规划和咨询记录就读不到了，一般不要改。
  STORAGE_KEY_PROFILE: 'ps_profile_v1',
  STORAGE_KEY_TESTS: 'ps_tests_v1',
  STORAGE_KEY_INTERVIEW: 'ps_interview_v1',
  STORAGE_KEY_PLAN: 'ps_plan_v1',
  STORAGE_KEY_HISTORY: 'ps_consult_v1',
  STORAGE_KEY_PORTRAITS: 'ps_portrait_v1',

  // 健康板块：身体信息（出生年份、性别）只存本机，用于身体年龄估算对照。
  STORAGE_KEY_HEALTH: 'ps_health_profile_v1'
};

// 兼容旧版键名：旧的未来规划页面用过 window.FP_CONFIG，
// 新页面只读 window.PS_CONFIG；下面这行只是防止旧书签/旧缓存报错，不用改。
window.FP_CONFIG = window.PS_CONFIG;
