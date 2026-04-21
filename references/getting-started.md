# OpenSpec 快速入门指南

## 安装

```bash
# 需要 Node.js 20.19.0+
npm install -g @fission-ai/openspec@latest
```

## 初始化项目

```bash
cd your-project
openspec init
```

可选参数：
- `--tools claude,cursor` — 指定 AI 工具
- `--tools all` — 启用所有支持的工具
- `--profile custom` — 使用自定义工作流
- `--force` — 跳过交互确认

初始化后结构：
```
openspec/
├── specs/           # 规范（源头真相）
├── changes/         # 变更提案
└── config.yaml      # 配置
```

同时会生成对应 AI 工具的配置文件（.claude/skills/、.cursor/skills/ 等）。

## 第一个变更

### 快速路径（推荐）

```
你: /opsx:propose add-dark-mode

AI:  Created openspec/changes/add-dark-mode/
     ✓ proposal.md — 为什么做、做什么
     ✓ specs/       — 需求和场景
     ✓ design.md    — 技术方案
     ✓ tasks.md     — 实现清单
     Ready for implementation!
```

### 实现任务

```
你: /opsx:apply

AI:  Working through tasks...
     ✓ 1.1 Created ThemeContext
     ✓ 1.2 Added CSS custom properties
     ✓ 1.3 Implemented localStorage persistence
     All tasks complete!
```

### 归档

```
你: /opsx:archive

AI:  ✓ Merged specs into openspec/specs/ui/spec.md
     ✓ Moved to openspec/changes/archive/2025-01-24-add-dark-mode/
     Done!
```

## 完整路径对比

**快速路径（core 默认）：**
```
/opsx:propose → /opsx:apply → /opsx:archive
```

**扩展路径（需启用）：**
```
/opsx:new → /opsx:ff → /opsx:apply → /opsx:verify → /opsx:archive
```

启用扩展路径：
```bash
openspec config profile
openspec update
```

## 常用 CLI

```bash
openspec list              # 查看活跃变更
openspec show <name>       # 查看变更详情
openspec validate <name>   # 验证格式
openspec view              # 交互式仪表盘
```

## 支持的 AI 工具

Claude Code, Cursor, Windsurf, GitHub Copilot, Cline, Codex, Trae, Kiro, Amazon Q, Gemini 等 25+ 工具。
