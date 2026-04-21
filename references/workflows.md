# OpenSpec 工作流模式

## 核心理念：动作而非阶段

```
传统（阶段锁定）：
PLANNING ────────► IMPLEMENTING ────────► DONE

OpenSpec（灵活动作）：
proposal ──► specs ──► design ──► tasks ──► implement
```

## 模式一：快速功能

需求明确时使用。

```
/opsx:new → /opsx:ff → /opsx:apply → /opsx:verify → /opsx:archive
```

或者更简单：
```
/opsx:propose → /opsx:apply → /opsx:archive
```

**适用场景：**
- 小中型功能
- Bug 修复
- 需求明确的变更

## 模式二：探索式

需求不明确或需要调查时使用。

```
/opsx:explore → /opsx:new → /opsx:continue → ... → /opsx:apply
```

```
你: /opsx:explore
AI: What would you like to explore?
你: 如何处理移动端认证？
AI: [分析代码库] 有三个方案... 你倾向哪个？
你: JWT，开始变更。
   /opsx:new add-jwt-auth
```

**适用场景：**
- 性能优化
- 架构决策
- 需求模糊
- Bug 调查

## 模式三：并行变更

多个变更同时进行，互不冲突。

```
变更 A: /opsx:new → /opsx:ff → /opsx:apply (进行中)
                                         │
                                    上下文切换
                                         │
变更 B: /opsx:new → /opsx:ff → /opsx:apply
```

完成后可用 `/opsx:bulk-archive` 批量归档，自动处理规范冲突。

**适用场景：**
- 并行工作流
- 紧急中断
- 团队协作

## 完成变更的推荐流程

```
/opsx:apply → /opsx:verify → /opsx:archive
```

1. **apply** — 实现任务
2. **verify** — 验证实现与制品一致（不会阻止归档，但会暴露问题）
3. **archive** — 最终归档，合并 Delta 到主规范

## 何时更新 vs 新建变更

**更新现有变更：**
- 同一意图，优化执行
- 范围缩小（MVP 优先）
- 基于代码实际情况修正
- 实现过程中发现设计需要微调

**新建变更：**
- 意图根本改变
- 范围爆炸到完全不同的工作
- 原变更可独立标记"完成"
- 修改会让制品更混乱

## /opsx:ff vs /opsx:continue 选择

| 情况 | 使用 |
|------|------|
| 需求明确，准备构建 | `/opsx:ff` |
| 边探索边做，想审查每步 | `/opsx:continue` |
| 想在 specs 前迭代 proposal | `/opsx:continue` |
| 时间紧迫 | `/opsx:ff` |
| 复杂变更，需要控制 | `/opsx:continue` |

**经验法则：** 能一次性描述完整范围 → ff；边做边想 → continue。
