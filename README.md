# skill-mcp-switch

DSH 插件：在右侧栏增加 **Skills & MCP** 页签，按会话开关 Skill 与 MCP 的注入。关闭只影响当前会话，不改全局配置，也不影响其他会话。

## 功能

- **Skill 开关**：关闭后，该 Skill 从当前会话的技能目录和 `/技能名` 调用中消失。
- **MCP 开关**：可关闭整个服务器或单个工具；工具从模型工具表隐藏，但 MCP 连接保留。
- **分组与搜索**：按“已注入 / 未注入 / 已关闭”展示，支持搜索、刷新、恢复全部。
- **紧凑卡片**：Skill 每行 4 个，显示名称、开关、使用次数和“查看”；悬停可看描述和状态。
- **常用优先**：“未注入 / 已关闭”按使用次数排序，次数相同按最近使用时间、名称排序。
- **预览与翻译**：可查看 SKILL.md 全文及 MCP 工具描述和参数 Schema；支持一键生成简体中文译文，代码、命令、路径等保持原样，译文会缓存。
- **锁定提示**：全局禁用或不可切换的项目会锁定，原因显示在开关按钮的悬停提示中。
- **主题适配**：适配浅色与深色模式，深色模式下开关保持清晰可见。

## 说明

- 子会话通过 `parentSession` 继承父会话的关闭项；超过 90 天的旧会话覆盖会自动清理。
- PTC 预设下 MCP 工具是 `run_code` 的 SDK bindings，不在 `tools.getAll(agent)` 的直接入口里；注入状态改从 agent 的工具注册视图判断，原生与 PTC 预设均适用。
- 开关改动在下一次模型步生效，切换带 350ms 防抖；不做跨窗口实时同步。
- 只写自己的 `~/.dsh/skill-mcp-switch/` 状态与缓存文件，MCP 配置和 DSH 注册表只读。
- 使用次数来自成功的 `skill` 工具加载和 `/技能名` 手动调用，跨会话累计。
- 修改 `lib/index.js` 后需重启 host 或重新安装插件；修改 `lib/client.js` 后刷新页面即可。

## 接口

- `GET  /api/skill-mcp-switch/inventory?sessionId=`
- `POST /api/skill-mcp-switch/toggle`
- `GET  /api/skill-mcp-switch/skill-md?sessionId=&name=`
- `GET  /api/skill-mcp-switch/tool-detail?sessionId=&name=`
- `POST /api/skill-mcp-switch/translate`
- `GET  /api/skill-mcp-switch/health`

## 安装与更新

```powershell
# 在 workspace 根目录
# 通过 plugin_manager install_bundle 以 file: 依赖安装进 desktop profile
```

`file:` 依赖按文件拷贝而非软链。更新后需把新文件同步到
`~/.dsh/profiles/desktop/node_modules/skill-mcp-switch/lib/`，然后重启 host（或重装插件），并刷新页面。
