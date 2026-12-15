# skill-mcp-switch

DSH 插件：在右侧栏添加一个 **Skills & MCP** 页签，按**会话**列出全部 Skill 与 MCP，已注入的排在前面，并允许逐个开关取消注入。

> 功能速览见 [FEATURES.md](./FEATURES.md)。

> 在单个会话里开关某个 Skill 或 MCP，只影响当前会话：Skill 从模型目录和 `/name` 手打调用里消失，MCP 工具从模型工具表里被遮罩（连接保留），全局配置和其他会话不受影响。面板按“已注入 / 未注入”分组，支持搜索、恢复全部、按 90 天清理旧会话覆盖、子会话继承父会话开关。Skill 与 MCP 工具都能在弹窗里查看原文/描述，支持一键翻译成简体中文（最低限度翻译：只译自然语言，代码、命令、路径、JSON 结构和专有名词原样保留，译文落盘缓存）以及 Ctrl+A 全选、复制全文。

## 行为

- **Skill 关闭**：在该会话的 agent scope 里注册一个同名 provider 遮蔽（`modelInvocable:false` + `userInvocable:false`），模型目录里不再出现，`/name` 手动调用也失效。只影响这个会话。
- **MCP 关闭**：对该会话调用 `agent.ctx.tools.restrict({ deny })` 遮罩工具（服务器级 = deny 其全部 `mcp__<server>__*`）。模型工具表里消失；**MCP 连接/进程保留**（只停止注入，不省资源）。
- **继承**：子会话通过 `SessionHeader.parentSession` 继承父会话的关闭集合。
- **只减不加**：被全局禁用/未连接的项显示为灰项、开关不可点，并给出原因。
- **独立性**：只写自己的 `~/.dsh/skill-mcp-switch/state.json`；只读 `dsh-mcp.json` 与 DSH 注册表；不调用其他插件的接口，不写它们的配置。
- **生效时机**：下一个模型步（工具表/技能目录每步重算）；切换有 350ms 防抖；不做跨窗口实时同步。
- **状态清理**：启动时删除"不在会话索引中且超过 90 天"的条目。
- **常用优先**：宿主监听成功的 `skill` 工具加载和 `/name` 手动调用，按技能名累计使用次数并写入 `state.json` 的 `skillUsage`；「未注入 / 已关闭」分组按使用次数降序、最近使用时间、名称排序。计数跨会话累计，悬停 tile 可见使用次数。
- **SKILL.md 中文翻译**：预览弹窗里点「翻译成中文」，host 侧用当前会话的模型路由做**最低限度翻译**——只译自然语言，代码块/命令/路径/URL/frontmatter 键名/Markdown 结构/产品名保持原样，不增删、不解释。超过 12000 字符按代码围栏外的空行分段翻译。
- **翻译缓存**：结果按原文 sha1 持久化在 `~/.dsh/skill-mcp-switch/translations.json`（最多 200 条，按最近使用淘汰，原子写入）；重启 host 后仍命中。原文改了 hash 即变，自动重译。预览里「重新翻译」按钮会带 `force:true` 跳过缓存重译并覆盖。每次翻译/命中都会确保译文文件存在于 `~/.dsh/skill-mcp-switch/translations/<name>.<hash8>.zh.md`；预览顶部显示的路径随「原文 / 中文」切换（中文时显示这个译文文件路径）。
- 注意：翻译是直接调用 `ctx.llm` 的一次模型请求，不新开 subagent 会话，也不会写入会话历史。

## 接口

- `GET  /api/skill-mcp-switch/inventory?sessionId=`
- `POST /api/skill-mcp-switch/toggle` `{ sessionId, kind: 'skill' | 'mcpServer' | 'mcpTool', name, enabled }`
- `GET  /api/skill-mcp-switch/skill-md?sessionId=&name=`
- `GET  /api/skill-mcp-switch/tool-detail?sessionId=&name=` —— MCP 工具详情（描述 + 参数 Schema 的 Markdown）
- `POST /api/skill-mcp-switch/translate` `{ sessionId, name, kind?, force? }`，`kind` 为 `skill`（默认）或 `tool`
- `GET  /api/skill-mcp-switch/health`

## 安装与更新

```powershell
# 在 workspace 根目录
# 通过 plugin_manager install_bundle 以 file: 依赖安装进 desktop profile
```

注意：`file:` 依赖是按文件拷贝而非软链的。改完 `skill-mcp-switch/lib/*` 后，需要把新文件同步到
`~/.dsh/profiles/desktop/node_modules/skill-mcp-switch/lib/`（正在运行的 host 会锁住 `index.js`，
需重启 host 或重新安装），然后刷新页面让浏览器重新拉取 `client.js`。
