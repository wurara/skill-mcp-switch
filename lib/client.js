// skill-mcp-switch — client half
//
// One right-sidebar tab type ("Skills & MCP") with a guide entry so it can be
// opened from the sidebar guide. Its body is session-scoped and talks to the
// host half over /api/skill-mcp-switch/* only.

window.__ModuleLoader__.load({
  id: 'skill-mcp-switch',
  factory(require) {
    const React = require('react')
    const e = React.createElement
    const { useState, useEffect, useCallback, useMemo, useRef } = React

    const ID = 'skill-mcp-switch'
    const KIND = 'skill-mcp-switch'
    const API = '/api/skill-mcp-switch'

    const styles = `
.sms-root { display:flex; flex-direction:column; height:100%; min-height:0; font-size:12.5px; line-height:1.45; color:inherit; box-sizing:border-box; position:relative; }
.sms-head { flex:0 0 auto; display:flex; flex-direction:column; gap:8px; padding:10px 12px 8px; border-bottom:1px solid color-mix(in srgb, currentColor 12%, transparent); }
.sms-head-row { display:flex; align-items:center; gap:8px; }
.sms-tabs { display:flex; gap:2px; padding:2px; border-radius:8px; background:color-mix(in srgb, currentColor 7%, transparent); }
.sms-tab { flex:1 1 auto; border:0; background:transparent; color:inherit; opacity:.65; border-radius:6px; padding:3px 10px; font-size:12px; font-weight:550; cursor:pointer; white-space:nowrap; }
.sms-tab:hover { opacity:.9; }
.sms-tab.on { opacity:1; background:color-mix(in srgb, currentColor 13%, transparent); box-shadow:0 1px 2px rgba(0,0,0,.12); }
.sms-tab .sms-count { font-weight:400; opacity:.7; margin-left:4px; font-size:11px; }
.sms-icon-btn { flex:0 0 auto; width:26px; height:26px; display:inline-flex; align-items:center; justify-content:center; border:1px solid color-mix(in srgb, currentColor 18%, transparent); border-radius:7px; background:transparent; color:inherit; cursor:pointer; font-size:13px; line-height:1; padding:0; }
.sms-icon-btn:hover { background:color-mix(in srgb, currentColor 8%, transparent); }
.sms-icon-btn:disabled { opacity:.4; cursor:not-allowed; }
.sms-btn { background:transparent; color:inherit; border:1px solid color-mix(in srgb, currentColor 22%, transparent); border-radius:6px; padding:2px 8px; font-size:11.5px; cursor:pointer; white-space:nowrap; }
.sms-btn:hover { background:color-mix(in srgb, currentColor 8%, transparent); }
.sms-btn:disabled { opacity:.4; cursor:not-allowed; }
.sms-btn:focus-visible, .sms-tab:focus-visible, .sms-icon-btn:focus-visible, .sms-switch:focus-visible, .sms-caret:focus-visible { outline:2px solid rgb(52,120,246); outline-offset:1px; }
.sms-search-wrap { position:relative; display:flex; align-items:center; }
.sms-search { width:100%; box-sizing:border-box; background:color-mix(in srgb, currentColor 4%, transparent); color:inherit; border:1px solid color-mix(in srgb, currentColor 18%, transparent); border-radius:7px; padding:4px 26px 4px 9px; font-size:12px; outline:none; }
.sms-search:focus { border-color:rgba(52,120,246,.7); }
.sms-search::placeholder { color:inherit; opacity:.45; }
.sms-clear { position:absolute; right:4px; border:0; background:transparent; color:inherit; opacity:.5; cursor:pointer; font-size:13px; line-height:1; padding:2px 4px; border-radius:4px; }
.sms-clear:hover { opacity:.9; background:color-mix(in srgb, currentColor 10%, transparent); }
.sms-toolbar { flex:0 0 auto; display:flex; align-items:center; gap:8px; padding:6px 12px; font-size:11px; opacity:.75; border-bottom:1px solid color-mix(in srgb, currentColor 8%, transparent); }
.sms-toolbar .sms-spacer { flex:1 1 auto; }
.sms-scroll { flex:1 1 auto; min-height:0; overflow:auto; padding:6px 10px 14px; }
.sms-group { margin-bottom:10px; }
.sms-group-title { display:flex; align-items:center; gap:6px; font-size:10.5px; letter-spacing:.05em; text-transform:uppercase; opacity:.5; padding:8px 2px 5px; position:sticky; top:0; background:var(--dsh-bg, transparent); backdrop-filter:blur(4px); z-index:1; }
.sms-group-title .sms-spacer { flex:1 1 auto; }
.sms-item { border:1px solid color-mix(in srgb, currentColor 12%, transparent); border-radius:9px; padding:8px 9px; margin-bottom:6px; background:color-mix(in srgb, currentColor 2.5%, transparent); transition:background .12s, border-color .12s; }
.sms-item:hover { background:color-mix(in srgb, currentColor 5.5%, transparent); border-color:color-mix(in srgb, currentColor 20%, transparent); }
.sms-item.is-off { border-style:dashed; }
.sms-skill-grid { display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:6px; }
.sms-skill-tile { display:flex; flex-direction:column; justify-content:space-between; gap:6px; min-width:0; min-height:56px; border:1px solid color-mix(in srgb, currentColor 12%, transparent); border-radius:8px; padding:6px 7px; background:color-mix(in srgb, currentColor 2.5%, transparent); transition:background .12s, border-color .12s; }
.sms-skill-tile.is-previewable { cursor:pointer; }
.sms-skill-tile:hover { background:color-mix(in srgb, currentColor 5.5%, transparent); border-color:color-mix(in srgb, currentColor 20%, transparent); }
.sms-skill-tile.is-off { border-style:dashed; }
.sms-skill-tile.is-off .sms-skill-tile-name { opacity:.55; }
.sms-skill-tile:focus-visible { outline:2px solid rgb(52,120,246); outline-offset:1px; }
.sms-skill-tile-head { display:flex; align-items:flex-start; gap:4px; min-width:0; }
.sms-skill-tile-name { flex:1 1 auto; min-width:0; font-weight:600; font-size:11.5px; line-height:1.25; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow-wrap:anywhere; }
.sms-skill-usage { flex:0 0 auto; font-size:9.5px; line-height:1.3; opacity:.55; white-space:nowrap; font-variant-numeric:tabular-nums; }
.sms-skill-tile-foot { display:flex; align-items:center; justify-content:space-between; gap:4px; min-width:0; }
.sms-skill-tile .sms-switch { width:28px; height:16px; margin-top:0; }
.sms-skill-tile .sms-knob { width:10px; height:10px; }
.sms-skill-tile .sms-switch.on .sms-knob { transform:translateX(12px); }
.sms-skill-open { min-width:0; font-size:10px; opacity:.5; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.sms-skill-tile.is-previewable:hover .sms-skill-open { opacity:.9; }
.sms-item-main { display:flex; align-items:flex-start; gap:9px; min-width:0; }
.sms-item-body { flex:1 1 auto; min-width:0; }
.sms-item-side { flex:0 0 auto; display:flex; align-items:center; gap:4px; }
.sms-item-title { display:flex; align-items:center; gap:5px; flex-wrap:wrap; min-width:0; }
.sms-name { font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:100%; }
.sms-src { font-size:10px; opacity:.5; border:1px solid color-mix(in srgb, currentColor 16%, transparent); border-radius:4px; padding:0 4px; line-height:15px; white-space:nowrap; }
.sms-tags { display:inline-flex; gap:4px; flex-wrap:wrap; align-items:center; }
.sms-tag { font-size:10px; padding:0 5px; border-radius:999px; line-height:16px; border:1px solid transparent; white-space:nowrap; }
.sms-tag.inj { background:rgba(52,168,83,.16); color:rgb(66,185,99); }
.sms-tag.off { background:rgba(234,88,12,.16); color:rgb(240,124,50); }
.sms-tag.lock { background:color-mix(in srgb, currentColor 9%, transparent); opacity:.75; }
.sms-meta { font-size:10.5px; opacity:.55; margin-top:4px; overflow-wrap:anywhere; }
.sms-desc { font-size:11.5px; opacity:.72; margin-top:3px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
.sms-reason { font-size:10.5px; opacity:.6; margin-top:3px; font-style:italic; }
.sms-switch { position:relative; flex:0 0 auto; width:32px; height:19px; margin-top:1px; border-radius:10px; border:1px solid color-mix(in srgb, currentColor 42%, transparent); background:color-mix(in srgb, currentColor 14%, transparent); padding:0; cursor:pointer; transition:background .15s, border-color .15s; }
.sms-switch:hover { border-color:color-mix(in srgb, currentColor 62%, transparent); }
.sms-switch.on { background:rgb(52,120,246); border-color:rgb(52,120,246); }
.sms-knob { position:absolute; top:2px; left:2px; width:13px; height:13px; border-radius:50%; background:currentColor; opacity:.9; transition:transform .15s; }
.sms-switch.on .sms-knob { transform:translateX(13px); background:#fff; opacity:1; }
.sms-switch.disabled { opacity:.45; cursor:not-allowed; }
.sms-switch.busy .sms-knob { opacity:.45; }
.sms-caret { width:22px; height:22px; padding:0; border:0; background:transparent; color:inherit; opacity:.6; cursor:pointer; font-size:10px; line-height:22px; border-radius:5px; }
.sms-caret:hover { opacity:1; background:color-mix(in srgb, currentColor 8%, transparent); }
.sms-caret-xs { width:16px; height:16px; line-height:16px; font-size:9px; flex:0 0 auto; }
.sms-tool-wrap { display:flex; flex-direction:column; }
.sms-tool-desc { margin:0 0 3px 41px; font-size:11px; opacity:.68; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.5; }
.sms-tool-list { margin:8px 0 0 14px; border-left:2px solid color-mix(in srgb, currentColor 12%, transparent); padding-left:8px; display:flex; flex-direction:column; }
.sms-tools { margin:8px 0 0 41px; border-left:2px solid color-mix(in srgb, currentColor 12%, transparent); padding-left:9px; display:flex; flex-direction:column; gap:4px; }
.sms-tool { display:flex; align-items:center; gap:7px; padding:2px 0; font-size:11.5px; min-width:0; }
.sms-tool .sms-switch { width:28px; height:16px; margin-top:0; }
.sms-tool .sms-knob { width:10px; height:10px; }
.sms-tool .sms-switch.on .sms-knob { transform:translateX(12px); }
.sms-tool-name { font-family:ui-monospace, monospace; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.sms-tool .sms-spacer { flex:1 1 auto; }
.sms-tool-size { font-size:10px; opacity:.45; flex:0 0 auto; }
.sms-note { font-size:10.5px; opacity:.5; margin-top:4px; }
.sms-empty { opacity:.55; font-size:11.5px; padding:14px 6px; text-align:center; }
.sms-err { color:rgb(220,90,90); font-size:11.5px; padding:6px 12px; }
.sms-toastbox { position:absolute; left:50%; bottom:14px; transform:translateX(-50%); background:rgba(30,30,30,.93); color:#fff; border-radius:7px; padding:6px 12px; font-size:11.5px; pointer-events:none; z-index:5; box-shadow:0 4px 14px rgba(0,0,0,.25); }
.sms-overlay { position:fixed; inset:0; background:rgba(0,0,0,.45); display:flex; align-items:center; justify-content:center; z-index:1000; padding:24px; }
.sms-modal { background:var(--dsh-bg-elevated, rgb(32,32,32)); color:var(--dsh-fg, #e6e6e6); border:1px solid color-mix(in srgb, currentColor 18%, transparent); border-radius:10px; width:min(780px, 100%); max-height:84vh; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 12px 40px rgba(0,0,0,.35); }
.sms-modal-head { display:flex; align-items:center; gap:8px; flex-wrap:wrap; padding:10px 12px; border-bottom:1px solid color-mix(in srgb, currentColor 14%, transparent); }
.sms-modal-path { font-size:10.5px; opacity:.55; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex:1 1 auto; }
.sms-modal-body { padding:12px 14px; overflow:auto; font-family:ui-monospace, monospace; font-size:12px; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; margin:0; user-select:text; -webkit-user-select:text; cursor:text; flex:1 1 auto; }
.sms-modal-foot { padding:6px 12px; border-top:1px solid color-mix(in srgb, currentColor 10%, transparent); font-size:10.5px; opacity:.5; display:flex; gap:10px; align-items:center; }
.sms-spacer { flex:1 1 auto; }
.sms-busy-dot { width:6px; height:6px; border-radius:50%; background:rgb(52,120,246); opacity:.8; }
`

    function fmtInt(n) {
      if (n === null || n === undefined) return '—'
      return Number(n).toLocaleString('zh-CN')
    }
    function fmtShort(n) {
      if (n === null || n === undefined) return '—'
      if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M'
      if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
      return String(n)
    }

    function Switch(props) {
      const { checked, disabled, busy, onChange, label, reason } = props
      return e('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': checked,
        'aria-label': reason ? (label + '（' + reason + '）') : label,
        title: disabled ? (label + '（' + (reason || '不可切换') + '）') : (checked ? '点击关闭' : '点击开启'),
        disabled: Boolean(disabled),
        className: 'sms-switch' + (checked ? ' on' : '') + (disabled ? ' disabled' : '') + (busy ? ' busy' : ''),
        onClick: () => { if (!disabled) onChange(!checked) },
      }, e('span', { className: 'sms-knob' }))
    }

    function Panel(props) {
      const sessionId = props.sessionId
      const [data, setData] = useState(null)
      const [error, setError] = useState(null)
      const [loading, setLoading] = useState(false)
      const [query, setQuery] = useState('')
      const [view, setView] = useState('skills')
      const [collapsed, setCollapsed] = useState(() => new Set())
      const [preview, setPreview] = useState(null)
      const [previewView, setPreviewView] = useState('original')
      const [translating, setTranslating] = useState(false)
      const [toast, setToast] = useState(null)
      const [busy, setBusy] = useState(() => new Set())
      const [batchBusy, setBatchBusy] = useState(false)
      const modalRef = useRef(null)
      const preRef = useRef(null)
      const toastTimer = useRef(null)

      const flash = useCallback((message) => {
        setToast(message)
        if (toastTimer.current) clearTimeout(toastTimer.current)
        toastTimer.current = setTimeout(() => {
          toastTimer.current = null
          setToast(current => (current === message ? null : current))
        }, 1600)
      }, [])

      const load = useCallback(async (silent) => {
        if (!sessionId) { setError('当前没有会话'); return }
        if (!silent) setLoading(true)
        try {
          const res = await fetch(`${API}/inventory?sessionId=${encodeURIComponent(sessionId)}`, { cache: 'no-store' })
          const body = await res.json().catch(() => ({}))
          if (!res.ok || !body.ok) throw new Error(body.error || `HTTP ${res.status}`)
          setData(body)
          setError(null)
        } catch (err) {
          setError(String(err && err.message ? err.message : err))
        } finally {
          if (!silent) setLoading(false)
        }
      }, [sessionId])

      useEffect(() => { void load(false) }, [load])

      const setBusyKey = (key, on) => {
        setBusy(current => {
          const next = new Set(current)
          if (on) next.add(key); else next.delete(key)
          return next
        })
      }

      const toggle = useCallback(async (kind, itemName, enabled) => {
        if (!sessionId) return
        const key = `${kind}:${itemName}`
        setBusyKey(key, true)
        try {
          const res = await fetch(`${API}/toggle`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ sessionId, kind, name: itemName, enabled }),
          })
          const body = await res.json().catch(() => ({}))
          if (!res.ok || !body.ok) throw new Error(body.error || `HTTP ${res.status}`)
          setData(body)
          setError(null)
          flash(enabled ? '已恢复注入' : '已关闭注入（仅本会话）')
        } catch (err) {
          flash('操作失败：' + String(err && err.message ? err.message : err))
        } finally {
          setBusyKey(key, false)
        }
      }, [sessionId, flash])

      const batchEnable = useCallback(async (items) => {
        if (!sessionId || items.length === 0) return
        setBatchBusy(true)
        try {
          let latest = data
          for (const item of items) {
            const res = await fetch(`${API}/toggle`, {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ sessionId, kind: item.kind, name: item.name, enabled: true }),
            })
            const body = await res.json().catch(() => ({}))
            if (!res.ok || !body.ok) throw new Error(body.error || `HTTP ${res.status}`)
            latest = body
          }
          if (latest) setData(latest)
          setError(null)
          flash(`已恢复 ${items.length} 项`)
        } catch (err) {
          flash('操作失败：' + String(err && err.message ? err.message : err))
          void load(true)
        } finally {
          setBatchBusy(false)
        }
      }, [sessionId, data, flash, load])

      // Preview modal: focus it, let Ctrl/Cmd+A select the whole SKILL.md text,
      // and let Escape close it (capture phase so app shortcuts don't swallow them).
      useEffect(() => {
        if (!preview) return
        if (modalRef.current && typeof modalRef.current.focus === 'function') modalRef.current.focus()
        const onKey = (event) => {
          const key = String(event.key || '').toLowerCase()
          if ((event.ctrlKey || event.metaKey) && !event.altKey && key === 'a') {
            const node = preRef.current
            if (!node) return
            event.preventDefault()
            event.stopPropagation()
            const selection = window.getSelection && window.getSelection()
            if (!selection) return
            const range = document.createRange()
            range.selectNodeContents(node)
            selection.removeAllRanges()
            selection.addRange(range)
            return
          }
          if (key === 'escape') {
            event.preventDefault()
            event.stopPropagation()
            setPreview(null)
          }
        }
        document.addEventListener('keydown', onKey, true)
        return () => document.removeEventListener('keydown', onKey, true)
      }, [preview])

      const openPreview = useCallback(async (name) => {
        try {
          const res = await fetch(`${API}/skill-md?sessionId=${encodeURIComponent(sessionId)}&name=${encodeURIComponent(name)}`, { cache: 'no-store' })
          const body = await res.json().catch(() => ({}))
          if (!res.ok || !body.ok) throw new Error(body.error || `HTTP ${res.status}`)
          setPreview({ kind: 'skill', name: body.name, target: body.name, path: body.path, content: body.content, translated: null, translatedPath: null })
          setPreviewView('original')
          setTranslating(false)
        } catch (err) {
          flash('读取失败：' + String(err && err.message ? err.message : err))
        }
      }, [sessionId, flash])

      const openToolDetail = useCallback(async (toolName, label) => {
        try {
          const res = await fetch(`${API}/tool-detail?sessionId=${encodeURIComponent(sessionId)}&name=${encodeURIComponent(toolName)}`, { cache: 'no-store' })
          const body = await res.json().catch(() => ({}))
          if (!res.ok || !body.ok) throw new Error(body.error || `HTTP ${res.status}`)
          setPreview({ kind: 'tool', name: label || toolName, target: toolName, path: toolName, content: body.text, translated: null, translatedPath: null })
          setPreviewView('original')
          setTranslating(false)
        } catch (err) {
          flash('读取失败：' + String(err && err.message ? err.message : err))
        }
      }, [sessionId, flash])

      const translatePreview = useCallback(async (force) => {
        if (!preview || translating) return
        setTranslating(true)
        try {
          const res = await fetch(`${API}/translate`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ sessionId, kind: preview.kind || 'skill', name: preview.target || preview.name, force: force === true }),
          })
          const body = await res.json().catch(() => ({}))
          if (!res.ok || !body.ok) throw new Error(body.error || `HTTP ${res.status}`)
          setPreview(current => (current && current.name === preview.name ? { ...current, translated: body.content, translatedPath: body.translatedPath || null } : current))
          setPreviewView('zh')
          flash(body.cached ? '已使用缓存的译文' : '翻译完成并已缓存')
        } catch (err) {
          flash('翻译失败：' + String(err && err.message ? err.message : err))
        } finally {
          setTranslating(false)
        }
      }, [preview, translating, sessionId, flash])

      const shownPreviewText = preview ? (previewView === 'zh' && preview.translated ? preview.translated : preview.content) : ''
      const shownPreviewPath = preview
        ? (previewView === 'zh' && preview.translated ? (preview.translatedPath || preview.path) : preview.path)
        : ''

      const copyPreview = useCallback(async () => {
        if (!preview) return
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(shownPreviewText)
          } else {
            const area = document.createElement('textarea')
            area.value = shownPreviewText
            area.style.position = 'fixed'
            area.style.opacity = '0'
            document.body.appendChild(area)
            area.select()
            document.execCommand('copy')
            document.body.removeChild(area)
          }
          flash('已复制全文')
        } catch {
          flash('复制失败，请用 Ctrl+A 后手动复制')
        }
      }, [preview, shownPreviewText, flash])

      const q = query.trim().toLowerCase()
      const model = useMemo(() => {
        if (!data) return null
        const match = (...parts) => !q || parts.some(part => String(part || '').toLowerCase().includes(q))
        const skills = data.skills || []
        const servers = (data.mcp && data.mcp.servers ? data.mcp.servers : []).map(server => {
          const serverNameMatch = match(server.name)
          return {
            ...server,
            tools: (server.tools || []).filter(tool => serverNameMatch || match(tool.label, tool.name)),
          }
        })
        const filteredSkills = skills.filter(skill => match(skill.name, skill.description, skill.source))
        const filteredServers = servers.filter(server => match(server.name) || server.tools.length > 0)
        const skillInjected = filteredSkills.filter(skill => skill.injected)
        const skillRest = filteredSkills.filter(skill => !skill.injected).sort((a, b) =>
          (Number(b.usageCount) || 0) - (Number(a.usageCount) || 0) ||
          (Number(b.lastUsedAt) || 0) - (Number(a.lastUsedAt) || 0) ||
          a.name.localeCompare(b.name))
        const serverInjected = filteredServers.filter(server => server.injectedCount > 0 && !server.selfDisabled)
        const serverRest = filteredServers.filter(server => !(server.injectedCount > 0 && !server.selfDisabled))
        return {
          skills: skills.length,
          servers: servers.length,
          filteredSkills,
          filteredServers,
          skillInjected,
          skillRest,
          serverInjected,
          serverRest,
        }
      }, [data, q])

      if (!data && loading) {
        return e('div', { className: 'sms-root' },
          e('style', null, styles),
          e('div', { className: 'sms-empty' }, '加载中…'))
      }
      if (!data && error) {
        return e('div', { className: 'sms-root' },
          e('style', null, styles),
          e('div', { className: 'sms-err' }, '加载失败：' + error),
          e('div', { style: { padding: '0 12px' } },
            e('button', { type: 'button', className: 'sms-btn', onClick: () => void load(false) }, '重试')))
      }
      if (!data || !model) return e('div', { className: 'sms-root' })

      const skillTile = (skill) => {
        const key = `skill:${skill.name}`
        const checked = !skill.selfDisabled
        const disabled = skill.locked || busy.has(key)
        const canPreview = Boolean(skill.hasPreview)
        const stateText = skill.locked ? '全局未注入（不可切换）' : skill.selfDisabled ? '本会话已关闭' : skill.injected ? '已注入' : '未注入'
        const usageCount = Number(skill.usageCount) || 0
        const tooltip = [skill.name, skill.description, stateText, `已使用 ${usageCount} 次`, canPreview ? '点击查看 SKILL.md' : null].filter(Boolean).join('\n')
        const open = canPreview ? () => void openPreview(skill.name) : null
        return e('div', {
          key: 'skill-' + skill.name,
          className: 'sms-skill-tile' + (skill.selfDisabled ? ' is-off' : '') + (canPreview ? ' is-previewable' : ''),
          title: tooltip,
          role: canPreview ? 'button' : undefined,
          tabIndex: canPreview ? 0 : undefined,
          onClick: open || undefined,
          onKeyDown: canPreview ? (event) => {
            if (event.target !== event.currentTarget) return
            const k = String(event.key || '').toLowerCase()
            if (k === 'enter' || k === ' ') {
              event.preventDefault()
              void openPreview(skill.name)
            }
          } : undefined,
        },
          e('span', { className: 'sms-skill-tile-head' },
            e('span', { className: 'sms-skill-tile-name' }, skill.name),
            e('span', { className: 'sms-skill-usage', title: `已使用 ${usageCount} 次` }, usageCount + '次')),
          e('span', { className: 'sms-skill-tile-foot' },
            e('span', { className: 'sms-skill-tile-switch', onClick: (event) => event.stopPropagation() },
              e(Switch, {
                checked: checked && !skill.locked,
                disabled,
                busy: busy.has(key),
                label: skill.name,
                reason: skill.locked ? skill.reason : null,
                onChange: (next) => void toggle('skill', skill.name, next),
              })),
            canPreview ? e('span', { className: 'sms-skill-open' }, '查看') : null))
      }

      const skillGrid = (skills) => e('div', { className: 'sms-skill-grid' }, skills.map(skillTile))

      const toolRow = (tool) => {
        const key = `mcpTool:${tool.name}`
        const checked = !tool.selfDisabled
        const disabled = !tool.denyable || busy.has(key)
        return e('div', { key: 'tool-' + tool.name, className: 'sms-item' + (tool.selfDisabled ? ' is-off' : '') },
          e('div', { className: 'sms-item-main' },
            e(Switch, {
              checked: checked && tool.denyable,
              disabled,
              busy: busy.has(key),
              label: tool.name,
              onChange: (next) => void toggle('mcpTool', tool.name, next),
            }),
            e('div', { className: 'sms-item-body' },
              e('div', { className: 'sms-item-title' },
                e('span', { className: 'sms-name', title: tool.name }, tool.label),
                e('span', { className: 'sms-tags' },
                  tool.injected ? e('span', { key: 'inj', className: 'sms-tag inj' }, '已注入') : null,
                  tool.selfDisabled ? e('span', { key: 'off', className: 'sms-tag off' }, '本会话已关') : null,
                  !tool.denyable ? e('span', { key: 'lock', className: 'sms-tag lock' }, '不可遮挡') : null)),
              tool.description ? e('div', { className: 'sms-desc', title: tool.description }, tool.description) : null,
              e('div', { className: 'sms-meta' }, tool.name, ' · schema ', fmtShort(tool.schemaChars), ' 字')),
            e('div', { className: 'sms-item-side' },
              e('button', {
                type: 'button',
                className: 'sms-btn',
                title: '查看工具描述与参数',
                onClick: () => void openToolDetail(tool.name, tool.label),
              }, '查看'))))
      }

      const serverCard = (server) => {
        const key = `mcpServer:${server.name}`
        const checked = !server.selfDisabled
        const isOpen = q ? true : !collapsed.has(server.name)
        const disabled = server.locked || busy.has(key)
        const toggleOpen = () => setCollapsed(current => {
          const next = new Set(current)
          if (next.has(server.name)) next.delete(server.name); else next.add(server.name)
          return next
        })
        return e('div', { key: 'server-' + server.name, className: 'sms-item' + (server.selfDisabled ? ' is-off' : '') },
          e('div', { className: 'sms-item-main' },
            e(Switch, {
              checked: checked && !server.locked,
              disabled,
              busy: busy.has(key),
              label: server.name,
              onChange: (next) => void toggle('mcpServer', server.name, next),
            }),
            e('div', { className: 'sms-item-body' },
              e('div', { className: 'sms-item-title' },
                e('span', { className: 'sms-name', title: server.name }, server.name),
                e('span', { className: 'sms-tags' },
                  server.injectedCount > 0 && !server.selfDisabled
                    ? e('span', { key: 'inj', className: 'sms-tag inj' }, `已注入 ${server.injectedCount}/${server.toolCount}`)
                    : null,
                  server.selfDisabled ? e('span', { key: 'off', className: 'sms-tag off' }, '本会话已关') : null,
                  server.locked ? e('span', { key: 'lock', className: 'sms-tag lock' }, '全局未注入') : null),
                e('span', { className: 'sms-src' }, server.store === 'project' ? '项目级' : server.store === 'global' ? '全局' : '未知')),
              e('div', { className: 'sms-meta' },
                fmtInt(server.toolCount), ' 工具 · schema ', fmtShort(server.schemaChars), ' 字'),
              server.reason ? e('div', { className: 'sms-reason' }, server.reason) : null),
            e('div', { className: 'sms-item-side' },
              e('button', {
                type: 'button',
                className: 'sms-btn',
                'aria-expanded': isOpen,
                'aria-label': isOpen ? '收起该 MCP 的工具' : '查看该 MCP 的工具',
                title: isOpen ? '收起工具列表' : '查看工具列表',
                onClick: toggleOpen,
              }, isOpen ? '收起' : '查看'))),
          isOpen ? e('div', { className: 'sms-tool-list' },
            server.tools.length === 0 ? e('div', { className: 'sms-note' }, '没有工具') : server.tools.map(toolRow),
            e('div', { className: 'sms-note' }, '关闭仅停止注入，MCP 连接保留。')) : null)
      }

      const groupTitle = (label, extra) => e('div', { className: 'sms-group-title' },
        e('span', null, label),
        e('span', { className: 'sms-spacer' }),
        extra ? e('span', { style: { textTransform: 'none', letterSpacing: 0 } }, extra) : null)

      const skillsView = () => {
        const disabledItems = model.filteredSkills.filter(skill => skill.selfDisabled).map(skill => ({ kind: 'skill', name: skill.name }))
        return e('div', null,
          e('div', { className: 'sms-group' },
            model.skillInjected.length > 0 ? groupTitle('已注入', `${model.skillInjected.length} 项`) : null,
            skillGrid(model.skillInjected)),
          e('div', { className: 'sms-group' },
            model.skillRest.length > 0 ? groupTitle(model.skillInjected.length > 0 ? '未注入 / 已关闭' : '未注入', `${model.skillRest.length} 项`) : null,
            skillGrid(model.skillRest)),
          model.filteredSkills.length === 0 ? e('div', { className: 'sms-empty' }, q ? '没有匹配的 skill' : '没有 skill') : null,
          disabledItems.length > 0 ? e('div', { style: { padding: '4px 2px' } },
            e('button', {
              type: 'button',
              className: 'sms-btn',
              disabled: batchBusy,
              onClick: () => void batchEnable(disabledItems),
            }, batchBusy ? '处理中…' : `恢复全部（${disabledItems.length}）`)) : null)
      }

      const mcpView = () => {
        const disabledItems = []
        for (const server of model.filteredServers) {
          if (server.selfDisabled) disabledItems.push({ kind: 'mcpServer', name: server.name })
          for (const tool of server.tools) {
            if (tool.selfDisabled && !server.selfDisabled) disabledItems.push({ kind: 'mcpTool', name: tool.name })
          }
        }
        return e('div', null,
          e('div', { className: 'sms-group' },
            model.serverInjected.length > 0 ? groupTitle('已注入', `${model.serverInjected.length} 项`) : null,
            model.serverInjected.map(serverCard)),
          e('div', { className: 'sms-group' },
            model.serverRest.length > 0 ? groupTitle(model.serverInjected.length > 0 ? '未注入 / 已关闭' : '未注入', `${model.serverRest.length} 项`) : null,
            model.serverRest.map(serverCard)),
          model.filteredServers.length === 0 ? e('div', { className: 'sms-empty' }, q ? '没有匹配的 MCP' : '没有 MCP') : null,
          disabledItems.length > 0 ? e('div', { style: { padding: '4px 2px' } },
            e('button', {
              type: 'button',
              className: 'sms-btn',
              disabled: batchBusy,
              onClick: () => void batchEnable(disabledItems),
            }, batchBusy ? '处理中…' : `恢复全部（${disabledItems.length}）`)) : null)
      }

      const disabledCount = view === 'skills'
        ? model.filteredSkills.filter(skill => skill.selfDisabled).length
        : model.filteredServers.filter(server => server.selfDisabled).length

      return e('div', { className: 'sms-root' },
        e('style', null, styles),
        e('div', { className: 'sms-head' },
          e('div', { className: 'sms-head-row' },
            e('div', { className: 'sms-tabs', role: 'tablist' },
              e('button', {
                type: 'button',
                role: 'tab',
                'aria-selected': view === 'skills',
                className: 'sms-tab' + (view === 'skills' ? ' on' : ''),
                onClick: () => setView('skills'),
              }, 'Skills', e('span', { className: 'sms-count' }, String(model.skills))),
              e('button', {
                type: 'button',
                role: 'tab',
                'aria-selected': view === 'mcp',
                className: 'sms-tab' + (view === 'mcp' ? ' on' : ''),
                onClick: () => setView('mcp'),
              }, 'MCP', e('span', { className: 'sms-count' }, String(model.servers)))),
            e('span', { className: 'sms-spacer' }),
            e('button', {
              type: 'button',
              className: 'sms-icon-btn',
              title: '刷新列表',
              'aria-label': '刷新列表',
              onClick: () => void load(true),
              disabled: loading,
            }, '↻')),
          e('div', { className: 'sms-search-wrap' },
            e('input', {
              className: 'sms-search',
              placeholder: view === 'skills' ? '搜索 skill 名称 / 描述 / 来源…' : '搜索 MCP / 工具名…',
              value: query,
              onChange: (event) => setQuery(event.target.value),
            }),
            query ? e('button', {
              type: 'button',
              className: 'sms-clear',
              title: '清空搜索',
              'aria-label': '清空搜索',
              onClick: () => setQuery(''),
            }, '×') : null)),
        error ? e('div', { className: 'sms-err' }, error) : null,
        disabledCount > 0 ? e('div', { className: 'sms-toolbar' },
          e('span', null, view === 'skills'
            ? `本会话已关闭 ${model.filteredSkills.filter(skill => skill.selfDisabled).length} 个 skill`
            : `本会话已关闭 ${disabledCount} 个 MCP 服务器`),
          e('span', { className: 'sms-spacer' })) : null,
        e('div', { className: 'sms-scroll' }, view === 'skills' ? skillsView() : mcpView()),
        toast ? e('div', { className: 'sms-toastbox' }, toast) : null,
        preview ? e('div', { className: 'sms-overlay', onClick: () => setPreview(null) },
          e('div', {
            className: 'sms-modal',
            ref: modalRef,
            tabIndex: -1,
            style: { outline: 'none' },
            role: 'dialog',
            'aria-label': preview.name + ' 详情',
            onClick: (event) => event.stopPropagation(),
          },
            e('div', { className: 'sms-modal-head' },
              e('span', { className: 'sms-name' }, preview.name),
              preview.translated ? e('div', { className: 'sms-tabs', style: { margin: '0 4px' }, role: 'tablist' },
                e('button', {
                  type: 'button',
                  role: 'tab',
                  'aria-selected': previewView === 'original',
                  className: 'sms-tab' + (previewView === 'original' ? ' on' : ''),
                  onClick: () => setPreviewView('original'),
                }, '原文'),
                e('button', {
                  type: 'button',
                  role: 'tab',
                  'aria-selected': previewView === 'zh',
                  className: 'sms-tab' + (previewView === 'zh' ? ' on' : ''),
                  onClick: () => setPreviewView('zh'),
                }, '中文')) : null,
              e('span', { className: 'sms-spacer' }),
              e('button', {
                type: 'button',
                className: 'sms-btn',
                disabled: translating,
                title: preview.translated ? '忽略缓存重新翻译' : '用模型做最低限度的中文翻译（结果会落盘缓存）',
                onClick: () => void translatePreview(Boolean(preview.translated)),
              }, translating ? '翻译中…' : (preview.translated ? '重新翻译' : '翻译成中文')),
              e('button', { type: 'button', className: 'sms-btn', title: '复制当前显示的内容', onClick: () => void copyPreview() }, '复制全文'),
              e('button', { type: 'button', className: 'sms-btn', onClick: () => setPreview(null) }, '关闭')),
            e('div', { className: 'sms-modal-head', style: { borderBottom: 0, paddingTop: 0, paddingBottom: 6 } },
              e('span', { className: 'sms-modal-path', title: shownPreviewPath }, shownPreviewPath)),
            translating ? e('div', { className: 'sms-toolbar', style: { borderBottom: 0 } },
              '正在翻译（最低限度：仅译自然语言，代码 / 命令 / 路径保持原样）…') : null,
            e('pre', { className: 'sms-modal-body', ref: preRef }, shownPreviewText),
            e('div', { className: 'sms-modal-foot' },
              e('span', null, previewView === 'zh' && preview.translated ? '机器翻译（最低限度）：代码 / 命令 / 路径保持原文' : 'Ctrl+A 全选'),
              e('span', null, 'Esc 关闭'),
              e('span', null, fmtShort(shownPreviewText.length) + ' 字')))) : null)
    }

    return {
      inject: ['slots', 'sidebarRightTabs'],
      apply(ctx) {
        ctx.effect(() => ctx.sidebarRightTabs.register({
          id: ID,
          kind: KIND,
          title: () => 'Skills & MCP',
          keepMounted: false,
          guide: [{
            id: 'skill-mcp-switch',
            order: 420,
            title: () => 'Skills & MCP',
            description: () => '本会话的 Skill 与 MCP 注入开关',
          }],
        }), 'skill-mcp-switch: tab type')
        ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab',
          key: ID,
        }, Panel)), 'skill-mcp-switch: tab body')
      },
    }
  },
})
