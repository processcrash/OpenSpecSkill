# OpenSpec 核心概念

## 规范（Specs）

规范描述系统的**可观察行为**，不是实现计划。

### 结构

```markdown
# <Domain> Specification

## Purpose
<Domain 的高层描述>

## Requirements

### Requirement: <Name>
The system SHALL/MUST <behavior>.

#### Scenario: <Name>
- GIVEN <前提条件>
- WHEN <操作>
- THEN <预期结果>
- AND <附加结果>
```

### 关键元素

| 元素 | 用途 |
|------|------|
| `## Purpose` | Domain 的总体描述 |
| `### Requirement:` | 系统必须具备的特定行为 |
| `#### Scenario:` | 可验证的具体示例 |
| SHALL/MUST | 绝对要求（RFC 2119） |
| SHOULD | 推荐，允许例外 |
| MAY | 可选 |

### 规范中避免的内容

- 内部类/函数名
- 库/框架选择
- 逐步实现细节
- 执行计划（这些属于 design.md 或 tasks.md）

**快速检验：** 如果换一种实现方式但外部可见行为不变，那它不应该在规范中。

## 变更（Changes）

每个变更是一个自包含的文件夹：

```
changes/add-dark-mode/
├── proposal.md      # Why + What（意图和范围）
├── design.md        # How（技术方案）
├── tasks.md         # Steps（实现步骤）
├── .openspec.yaml   # 元数据（可选）
└── specs/           # Delta 规范
    └── ui/spec.md
```

### 制品流程

```
proposal ──► specs ──► design ──► tasks ──► implement
   ▲           ▲          ▲                    │
   └───────────┴──────────┴────────────────────┘
            随时可回溯更新
```

### Proposal（proposal.md）

```markdown
# Proposal: <Name>

## Intent
<为什么要做>

## Scope
In scope:
- <范围 1>
- <范围 2>

Out of scope:
- <排除项>

## Approach
<高层技术方案>
```

### Design（design.md）

```markdown
# Design: <Name>

## Technical Approach
<技术方案>

## Architecture Decisions

### Decision: <Name>
<决策理由>
```

### Tasks（tasks.md）

```markdown
# Tasks

## 1. <Category>
- [ ] 1.1 <Task description>
- [ ] 1.2 <Task description>

## 2. <Category>
- [ ] 2.1 <Task description>
```

**最佳实践：**
- 相关任务分组
- 层级编号（1.1, 1.2）
- 任务粒度控制在一次会话内可完成
- 完成后勾选

## Delta 规范

### 归档合并规则

| Section | 含义 | 归档行为 |
|---------|------|---------|
| `## ADDED Requirements` | 新增行为 | 追加到主规范 |
| `## MODIFIED Requirements` | 修改行为 | 替换已有需求 |
| `## REMOVED Requirements` | 废弃行为 | 从主规范删除 |

### 为什么用 Delta 而非全量规范

1. **清晰** — 只看变更部分，不用心算 diff
2. **避免冲突** — 多个变更可同时修改同一规范文件
3. **审查高效** — 审查者只关注变更内容
4. **Brownfield 友好** — 修改现有行为是一等公民

## 规范层级

- **Lite（默认）** — 简短的行为描述、清晰范围、几个验收检查
- **Full（高风险）** — 跨团队/跨仓库变更、API 合约变更、迁移、安全/隐私

大多数变更应保持 Lite 级别。
