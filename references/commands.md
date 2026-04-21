# OpenSpec 命令参考

## 默认快速路径（core profile）

### /opsx:propose
一步创建变更并生成所有规划制品。

```
/opsx:propose [change-name-or-description]
```

示例：
```
你: /opsx:propose add-dark-mode
AI:  Created openspec/changes/add-dark-mode/
     ✓ proposal.md, specs/, design.md, tasks.md
     Ready for implementation. Run /opsx:apply.
```

### /opsx:explore
探索想法、调查问题、澄清需求。不创建制品，可过渡到 /opsx:propose。

```
/opsx:explore [topic]
```

### /opsx:apply
按 tasks.md 逐步实现，支持中断后恢复。

```
/opsx:apply [change-name]
```

### /opsx:archive
归档变更，合并 Delta 到主规范，移至 archive/。

```
/opsx:archive [change-name]
```

## 扩展工作流命令

### /opsx:new
创建变更脚手架，等待后续制品生成。

```
/opsx:new [change-name] [--schema <schema-name>]
```

### /opsx:continue
逐个创建下一制品（基于依赖链）。

```
/opsx:continue [change-name]
```

### /opsx:ff
快速创建所有规划制品。

```
/opsx:ff [change-name]
```

### /opsx:verify
验证实现与制品的一致性（完整性、正确性、连贯性）。

```
/opsx:verify [change-name]
```

验证三个维度：
| 维度 | 验证内容 |
|------|---------|
| Completeness | 所有任务完成，所有需求已实现 |
| Correctness | 实现与规范意图一致，边界情况已处理 |
| Coherence | 设计决策在代码中体现，模式一致 |

### /opsx:sync
手动合并 Delta 规范到主规范（可选，archive 会提示）。

```
/opsx:sync [change-name]
```

### /opsx:bulk-archive
批量归档多个变更，自动检测规范冲突。

```
/opsx:bulk-archive [change-names...]
```

### /opsx:onboard
引导式教程，走一遍完整工作流。

```
/opsx:onboard
```

## CLI 命令参考

| 命令 | 用途 | Agent 兼容 |
|------|------|-----------|
| `openspec init` | 初始化项目 | 否（交互式） |
| `openspec update` | 更新 AI 配置文件 | 否 |
| `openspec list` | 列出变更/规范 | 是 `--json` |
| `openspec show` | 查看详情 | 是 `--json` |
| `openspec validate` | 验证格式 | 是 `--all --json` |
| `openspec archive` | 归档变更 | 否 |
| `openspec view` | 交互式仪表盘 | 否 |
| `openspec status` | 查看制品进度 | 是 `--json` |
| `openspec config` | 修改设置 | 否 |
| `openspec instructions` | 获取下一步指引 | 是 `--json` |

支持的 AI 工具（--tools）：
amazon-q, claude, cline, codex, cursor, gemini, github-copilot, kilocode, kiro, windsurf, trae 等 25+。
