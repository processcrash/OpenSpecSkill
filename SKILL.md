---
name: openspec
description: |
  OpenSpec 规范驱动开发框架技能。当用户提到 OpenSpec、规范驱动开发、spec-driven development、
  需求规范化、/opsx 命令、变更提案、spec 管理、Delta Spec 等内容时使用此技能。
  支持 OpenSpec 项目初始化、变更提案创建、规范编写、任务跟踪、归档等完整工作流。
  适用于 Claude Code、Cursor、Windsurf 等 25+ AI 编程助手。
---

# OpenSpec — 规范驱动开发框架

## 概述

OpenSpec 是轻量级规范驱动开发(SDD)框架，让人类与 AI 在写代码前先就"做什么"达成一致。

核心理念：fluid > rigid, iterative > waterfall, easy > complex, brownfield-first。

## 快速开始

```bash
# 安装（需要 Node.js 20.19.0+）
npm install -g @fission-ai/openspec@latest

# 在项目中初始化
cd your-project
openspec init
```

初始化后告诉 AI：`/opsx:propose <你要构建的内容>`

## 项目结构

```
openspec/
├── specs/              # 系统行为规范（源头真相）
│   └── <domain>/spec.md
├── changes/            # 变更提案（每个变更一个文件夹）
│   └── <change-name>/
│       ├── proposal.md   # 为什么做、做什么
│       ├── specs/        # Delta 规范（变更内容）
│       │   └── <domain>/spec.md
│       ├── design.md     # 技术方案
│       └── tasks.md      # 实现任务清单
└── config.yaml         # 项目配置
```

## 核心 Slash 命令

### 默认快速路径（core profile）

| 命令 | 用途 |
|------|------|
| `/opsx:propose` | 一步创建变更并生成所有规划文档 |
| `/opsx:explore` | 探索想法、调查问题、澄清需求 |
| `/opsx:apply` | 按 tasks.md 逐步实现任务 |
| `/opsx:archive` | 归档已完成的变更，合并 Delta 到主规范 |

### 扩展工作流（需 openspec config profile 启用）

| 命令 | 用途 |
|------|------|
| `/opsx:new` | 创建变更脚手架 |
| `/opsx:continue` | 逐个创建下一制品 |
| `/opsx:ff` | 快速创建所有规划制品 |
| `/opsx:verify` | 验证实现与制品的一致性 |
| `/opsx:sync` | 手动合并 Delta 规范到主规范 |
| `/opsx:bulk-archive` | 批量归档多个变更 |
| `/opsx:onboard` | 引导式教程 |

## 工作流模式

### 快速功能
```text
/opsx:new → /opsx:ff → /opsx:apply → /opsx:verify → /opsx:archive
```
适合：需求明确的小中型功能、Bug 修复。

### 探索式
```text
/opsx:explore → /opsx:new → /opsx:continue → ... → /opsx:apply
```
适合：需求不明确、性能优化、架构决策。

### 并行变更
多个变更可同时存在，互不冲突。用 `/opsx:bulk-archive` 批量完成。

## Delta 规范格式

Delta Spec 是 OpenSpec 的核心概念，描述"什么在变"而非重写整个规范：

```markdown
# Delta for <Domain>

## ADDED Requirements

### Requirement: <Name>
The system MUST/SHALL <behavior>.

#### Scenario: <Name>
- GIVEN <precondition>
- WHEN <action>
- THEN <outcome>

## MODIFIED Requirements

### Requirement: <Name>
(Previously: <old description>)
The system MUST <new behavior>.

## REMOVED Requirements

### Requirement: <Name>
(Deprecated: <reason>)
```

归档时：ADDED → 追加到主规范；MODIFIED → 替换；REMOVED → 删除。

## CLI 命令

```bash
openspec init [path] [--tools <list>] [--profile core|custom]
openspec update [path]
openspec list [--specs|--changes] [--json]
openspec show <name> [--json]
openspec validate [name] [--all] [--json]
openspec archive <name>
openspec view              # 交互式仪表盘
openspec config profile    # 选择工作流配置
```

## 关键词约定

- **MUST/SHALL** — 绝对要求
- **SHOULD** — 推荐（允许例外）
- **MAY** — 可选
- **GIVEN/WHEN/THEN** — 场景结构（Given-When-Then）

## 工作原则

1. **先规范后代码** — 人类和 AI 在写代码前先对齐需求
2. **制品层层递进** — proposal → specs → design → tasks → 实现
3. **随时可回溯** — 任何制品发现需要调整，随时更新再继续
4. **保持轻量** — 大多数变更用 Lite 级别规范即可，高风险变更才用 Full

## 详细参考

需要更深入的内容时，读取对应参考文件：

- **快速入门**：见 [references/getting-started.md](references/getting-started.md)
- **核心概念**：见 [references/concepts.md](references/concepts.md)
- **命令参考**：见 [references/commands.md](references/commands.md)
- **工作流模式**：见 [references/workflows.md](references/workflows.md)

## 辅助脚本

初始化 OpenSpec 项目脚手架（不需要安装 OpenSpec CLI）：

```bash
node scripts/openspec_init.js <project-path> [--tools <list>] [--profile core|custom]
```
