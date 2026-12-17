(function () {
  const localScripts = [
    // languages → i18n-boot（定义 lang/isTauriApp）→ 依赖它们求值的三张表
    'data/languages.js',
    // 窗口标记必须最早注入：
    // ① 早于 i18n-boot.js —— loadlang() 的回调只遍历一次 [data-i18n]，窗口没进 DOM 就拿不到翻译
    // ② 早于 module/window.js —— 它在解析期把 .window 与 .window>.titbar 按下标配对绑定拖拽
    'data/window-templates.js',
    'scripts/mount-windows.js',
    'scripts/i18n-boot.js',
    'data/app-icons.js',
    'data/context-menus.js',
    'data/notices.js',
    'data/dock-panels.js',
    'scripts/terminal-eggs.js',
    'scripts/terminal.js',
    'data/tasks.js',
    'scripts/utils.js',

    'scripts/edge-bookmarks.js',
    'scripts/edge-address.js',
    'module/shared.js',
    'module/apps.js',
    'tauri/tauri_api.js',
    'desktop.js',
    'scripts/webgl.js',
    'module/window.js',
    'module/widget.js',
    'module/nowPlaying.js',
    'module/tab.js',

    'scripts/news.js',
    'scripts/lunar.js',
    'scripts/startup.js',
  ];

  localScripts.forEach((src) => {
    const script = document.createElement('script');
    script.src = src;
    // 强制按数组顺序依序执行
    script.async = false;
    document.body.appendChild(script);
  });
})();
