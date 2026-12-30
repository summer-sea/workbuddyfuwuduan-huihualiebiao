# session-history

在 CodeBuddy Code Web UI 原生侧栏内增加一个**可折叠的「历史会话」分区**，不遮盖当前对话，支持筛选、刷新、新建与一键切换历史会话。配色、字号与交互样式全部使用 Web UI 语义 CSS 变量，自动适配明暗主题。

> 状态：Beta 的 client Web Mod，依赖 `@tencent-ai/codebuddy-code` 2.192.0+ 的 Mods 机制。

## 功能

- 常驻在左侧「搜索智能体」面板的 `app.sidebar.agents.list.before` 插槽，可折叠/展开
- 读取 `ctx.sessions.history()`，按置顶与时间排序，显示相对时间
- 筛选框按标题、首条/末条用户消息、会话 ID 过滤
- 点击会话调用 `ctx.sessions.open(sessionId, cwd)` 直接切换；`ctx.sessions.subscribe()` 自动刷新
- 顶部按钮支持手动刷新与新建会话
- 中英双语，明暗主题自适应

## 安装

### 方式一：通过本仓库作为插件市场（推荐）

```bash
/plugin marketplace add summer-sea/workbuddyfuwuduan-huihualiebiao
/plugin install session-history@workbuddyfuwuduan-huihualiebiao
/reload-plugins
```

### 方式二：本地 `--plugin-dir` 加载

```bash
codebuddy --serve --host <你的IP> --port 7890 --auth password \
  --plugin-dir ./plugins/session-history
```

修改 `client/index.js` 后可在浏览器内执行 `/reload-plugins`，或调用 `POST /api/v1/plugins/reload`。

## 卸载

```bash
/plugin uninstall session-history@workbuddyfuwuduan-huihualiebiao
/plugin marketplace remove workbuddyfuwuduan-huihualiebiao
```

## 目录结构

```
.
├── .codebuddy-plugin/marketplace.json       # 市场目录（指向 plugins/session-history）
└── plugins/session-history/
    ├── .codebuddy-plugin/plugin.json        # 插件清单（含 client 入口声明）
    ├── package.json
    └── client/index.js                      # Mod 源码
```

## 说明

- 这个插件只改 Web UI 侧栏，不改动 Agent 运行时行为。
- 历史会话按工作区区分；空会话不会出现在官方历史列表中。
- 已在 `@tencent-ai/codebuddy-code` 2.192.0 上实测：通过市场安装后 `/api/v1/plugins` 识别为 `productKind: "mod"`、`status: "enabled"`，Web UI 侧栏正常加载。
- `client` Web Mod 仍属 Beta，官方 `plugin.json` 参考文档尚未收录该字段；如遇 CLI 版本兼容问题，可改用方式二 `--plugin-dir` 加载。

## License

MIT
