# skill-mcp-switch 功能总结

DSH 插件：在右侧栏提供 **Skills & MCP** 面板，按会话管理 Skill 与 MCP 的注入状态。

## 核心功能

- **会话级 Skill 开关**
  - 关闭后，该 Skill 从当前会话的模型技能目录中消失，`/技能名` 手动调用也失效。
  - 只影响当前会话，不改全局配置或其他会话。
- **会话级 MCP 开关**
  - 可关闭整个 MCP 服务器，或只关闭其中某个工具。
  - 被关闭的 MCP 工具从模型工具表中消失，但 MCP 连接和进程保留。
- **会话继承与清理**
  - 子会话通过 `parentSession` 继承父会话的关闭集合。
  - 启动时清理不在会话索引中且超过 90 天的旧会话覆盖。
- **只减不加、独立存储**
  - 只写自己的 `~/.dsh/skill-mcp-switch/state.json`。
  - MCP 配置、DSH 注册表和其他插件配置只读。
  - 全局禁用或不可切换的项目会保持锁定，并显示原因。

## 面板交互

- 右侧栏页签，按“已注入 / 未注入 / 已关闭”分组。
- 支持搜索、刷新、恢复全部已关闭项。
- Skill 使用 4 列紧凑卡片布局：显示名称、开关和“查看”入口。
- 悬停卡片可看到描述、状态和使用次数；不可切换 Skill 的原因显示在开关按钮提示中。
- MCP 服务器卡片可展开工具列表，逐工具开关。
- 适配浅色和深色主题，开关在暗色模式下保持清晰可见。

## 常用优先

- 宿主监听成功的 `skill` 工具加载和 `/技能名` 手动调用，按技能名累计使用次数。
- “未注入 / 已关闭”分组按使用次数降序排列，次数相同按最近使用时间和名称排序。
- 使用次数跨会话保存在 `state.json` 的 `skillUsage` 中。

## 预览与翻译

- 可查看 Skill 的 `SKILL.md` 全文，或 MCP 工具的描述与参数 Schema。
- 支持 bundled Skill 通过 `resourceBase` 目录定位并预览 `SKILL.md`。
- 预览弹窗支持复制全文、Ctrl+A 全选、Esc 关闭。
- 支持一键将 Skill 原文做最低限度简体中文翻译：
  - 只翻译自然语言，代码、命令、路径、URL、JSON 结构和专有名词保持原样。
  - 译文按原文哈希缓存，最多保留 200 条，重启 host 后仍可命中。
  - 每次翻译或命中都会落盘到 `~/.dsh/skill-mcp-switch/translations/`。

## 主要接口

- `GET  /api/skill-mcp-switch/inventory?sessionId=`
- `POST /api/skill-mcp-switch/toggle`
- `GET  /api/skill-mcp-switch/skill-md?sessionId=&name=`
- `GET  /api/skill-mcp-switch/tool-detail?sessionId=&name=`
- `POST /api/skill-mcp-switch/translate`
- `GET  /api/skill-mcp-switch/health`

## 生效方式

- Skill / MCP 开关改动在下一个模型步生效，切换带 350ms 防抖。
- 修改 `lib/index.js` 后需要重启 host 或重新安装插件；修改 `lib/client.js` 后刷新页面即可。
