---
name: skill-writing-skeleton
description: 把任何议论文写作题转化成可交互的"写作骨架"HTML 练习系统——基于 plus-one 脚手架原则，给学生论据池、骨架推荐、英文起句模板，让学生在认知支架下完成自己的英语议论文。当用户提供英语写作题（IELTS Task 2 / TOEFL Independent / 中考英语作文 / 雅思托福议论文 / argumentative essay），或提到"出一道作文题""学生写作训练""scaffolded writing""支架式写作""作文骨架""议论文练习""plus-one"等场景时触发。也适用于：老师想根据学生水平定制写作练习（基础/中级/高级），老师想生成不同骨架类型的训练（让步反驳/双边平衡/单边强论），老师想为同一个题目生成多个变体（不同种子论据、不同脚手架难度）。本 skill 产出的不只是一道题，而是一个完整的"思考 → 脑暴 → 选骨架 → 写作 → 反馈"五阶段练习系统。
---

# 写作骨架 · Skill

把英语议论文写作题转化成 plus-one 脚手架式的 HTML 写作练习系统。核心命题：**让学生在认知支架下产出自己的作文，而不是模仿范文或填空模板**。

## 这个 skill 是什么 / 不是什么

**是**：基于 plus-one 原则的写作脚手架生成器。生成的练习让学生：
1. 看到题目 → 自己挑论据 → 系统根据论据分布推荐骨架 → 在 plus-one 脚手架下写 → 看到结构化反馈
2. 学生的认知资源集中在 **真正需要练的部分**（把论据用英语扩展、想具体例子），而不是"想从哪开头"这种低阶问题

**不是**：
- 一个写作打分工具（生成的反馈是结构化检查，不是分数）
- 一个范文展示工具（不给学生看模板范文）
- 一个自动作文生成工具（学生必须自己写）

## 核心概念：plus-one 脚手架

plus-one 原则来自 Vygotsky 的 ZPD + Pressley 的 cognitive strategy instruction：**支架不是"留个空让学生填"，而是"在空里填进去当前学生还没掌握的那一步"**。

每个写作 slot 由四部分组成：

```
┌──────────────────────────────────────────┐
│ ① 中文 metacognitive 指令                 │ ← 元认知层：告诉学生这一步要做什么
│   "这一步要做让步：承认反方有理，但限定..."  │
├──────────────────────────────────────────┤
│ ② 学生的论据（自动注入）                   │ ← 内容层：从 brainstorm 注入
│   "Affordable alternatives not available  │
│    [反方]"                                │
├──────────────────────────────────────────┤
│ ③ 英文起句脚手架                          │ ← 句式层：plus-one
│   "It is true that ___[given]___.         │
│    This concern is valid in ___[blank]___"│
├──────────────────────────────────────────┤
│ ④ 学生写作框                              │ ← 学生的认知任务
│   [学生在这里写完整段落]                   │
└──────────────────────────────────────────┘
```

四种标记类型：
- **given**（系统已填）：句式起点、过渡词、关键句法结构 → 灰色下划线
- **blank**（学生要填）：内容、具体例子、扩展论述 → 红色虚线下划线
- **inject**（自动注入）：学生 brainstorm 时选的论据
- **eval**（不显示给学生）：用于 Stage 5 反馈检查的关键词

## 工作流（标准 7 步）

### Step 1: 接收需求并澄清

老师可能用以下任意方式提需求：

- **完整指定**："为雅思 Agree/Disagree 题生成写作训练，题目是 X，目标 Band 7，中级学生"
- **半指定**："给我一道单边强论型的环保题"
- **模糊指定**："学生最近写得不好，做几道题"
- **改造已有题**："这道题再生成一个版本，但骨架换成双边平衡型"

**判断动作**：
- 缺少**目标考试 / 学生水平 / 题型**：先问老师，但可以给默认值（IELTS Band 6.5 / 中级 / Agree-Disagree）
- 缺少**具体 prompt**：可以根据主题自动生成 1-2 个候选 prompt，让老师选
- 缺少**骨架偏好**：可以默认"让系统根据学生 brainstorm 推荐"
- 老师明确说"全权处理"：用合理默认值，并在生成时告诉老师每个决策

### Step 2: 生成或确认题目

题目应满足：
- **可论辩**：必须有真实的正反两面，不能是事实题（如"水的沸点是 100 度吗"）
- **学生能找到论据**：避免学生完全无背景知识的小众话题
- **符合目标考试题型**：
  - IELTS Agree/Disagree → "...do you agree or disagree?"
  - IELTS Discuss Both Views → "Discuss both views and give your opinion"
  - IELTS To What Extent → "To what extent do you agree?"
  - TOEFL Independent → "Do you agree or disagree with the following statement: ..."
  - 中考英语 → 通常是直接陈述句的辩论话题

**默认题型映射到骨架**：
- IELTS Agree/Disagree → 让步反驳型最稳
- IELTS Discuss Both Views → 双边平衡型最稳
- IELTS To What Extent → 单边强论型（强立场）或让步反驳型（部分同意）
- TOEFL Independent → 让步反驳型
- 中考 → 单边强论型（简单清晰）

### Step 3: 生成种子论据

为每个题目预生成 **4 个正方 + 4 个反方** 种子论据。这些是学生的"思考起点"，不是答案。

**好的种子论据的标准**：
1. **具体**：不要"对社会有好处"这种空话，要"creates jobs in renewable energy sectors"这种具体表述
2. **多样化**：4 个论据应该来自不同维度（经济 / 社会 / 环境 / 文化 / 心理 / 道德等）
3. **长度均匀**：每个 8-15 词，太短无内容，太长抢走学生思考空间
4. **避免重叠**：4 个论据不能是同一论点的不同表述
5. **难度匹配**：基础学生用简单词汇，高级学生用学术词汇

**示例（题目：Should governments ban single-use plastics?）**：

正方种子：
- Reduces ocean and landfill pollution（环境维度）
- Forces innovation in sustainable materials（经济/技术维度）
- Protects marine and wildlife ecosystems（生态维度）
- Signals long-term environmental commitment（政治/价值维度）

反方种子：
- Affordable alternatives are not yet widely available（经济现实维度）
- Disproportionately burdens low-income consumers（社会公平维度）
- Hurts small businesses that rely on cheap packaging（商业维度）
- Hard to enforce without strong infrastructure（执行可行性维度）

### Step 4: 准备骨架库

每道题至少要准备 3 种骨架的 `buildSlots` 函数：
- **让步反驳型**（默认推荐：正方多于反方时）
- **双边平衡型**（默认推荐：正反相当时）
- **单边强论型**（默认推荐：只选一边时）

如果题目特别适合某种骨架（如 Discuss Both Views 强制双边平衡），可以只准备一种，并在生成时告诉老师"这道题型只适合 X 骨架"。

骨架的 `buildSlots(args)` 函数接收学生选的论据数组，输出每个 slot 的结构。**关键**：函数要把论据**自动分配**到合适的 slot：
- 让步反驳型：反方论据 → 让步段；正方论据 → 反驳/主论段、举例段
- 单边强论型：3 个同向论据 → 3 个独立论据段
- 双边平衡型：正方论据 → Side A；反方论据 → Side B

参考 `assets/example-skeleton.js` 中的完整骨架定义。

### Step 5: 为每个 slot 写 plus-one 脚手架

这是 skill 的核心难点。每个 slot 的 `scaffoldText` 要遵循以下原则：

**given vs blank 的比例**（根据学生水平）：
- **基础水平**：given 占 60-70%（多给句式、多给过渡）
- **中级水平**：given 占 40-50%（关键句式给，内容留空）
- **高级水平**：given 占 20-30%（只给最关键的句法支架，大部分要学生写）

**given 优先承担的事**（这些是英语低阶卡点）：
1. 段落开头的过渡词 / 信号词（However / It is true that / In conclusion / Most importantly）
2. 关键句法结构（not X but Y / While X, Y / X is not A; rather, it is B）
3. 关键逻辑连接（because / by / as a result）

**blank 留给学生的事**（这些是认知核心训练点）：
1. 把论据扩展成完整句子
2. 想具体例子
3. 在指定句式里填入具体的论述内容
4. 把议题升华到价值层面（结尾段）

**scaffoldTip 的写法**：
- 必须分两部分：
  - "**给你的**：[列出 given 的句式或结构]"
  - "**你要做的**：[列出学生的具体认知任务]"
- 可以加 "**高分技巧**：[Band 8+ 的标志手法]" 等启发

### Step 6: 准备反馈检查规则

每个骨架的每个 slot 都要定义 `evalKey`，对应反馈引擎的检查规则。

**基于规则的检查**（不调用 LLM，跑得快）：
- 让步段：查 `\b(true|legitimate|valid|merit|admittedly)\b` → 让步信号词
- 反驳段：查 `\b(however|nevertheless|nonetheless|yet)\b` → 反驳转折词
- 反驳段：查 `\bnot\b.{1,40}\b(but|rather|instead)\b` → not X but Y 句式（Band 8+ 标志）
- 举例段：查数字、专有名词、`\b[A-Z][a-z]{2,}\b` → 具体性
- 结尾段：查 `\b(in conclusion|ultimately|in sum)\b` → 总结信号

**反馈消息的两种语气**：
- **good**（鼓励）："你用了典型的'承认对方'信号词。读者能清楚看到这是让步。"
- **warn**（建议）："没出现 'it is true / legitimate / merit' 这类信号词。让步段需要明确的'承认'标志。"

避免负面打击式语气。所有反馈都是 actionable 的建议。

### Step 7: 生成 HTML

读取 `assets/template.html`，把所有数据（题目、种子论据、骨架定义、scaffold 文本、反馈规则）组装成 JavaScript 对象，替换模板里的 `/* INJECT_DATA_HERE */` 标记，输出最终 HTML。

输出文件命名：`writing-skeleton-{topic-slug}.html`，如 `writing-skeleton-plastic-ban.html`。

## 边界与例外

**Skill 处理不了 / 应该转出去的情况**：

- **非议论文题型**：记叙文、说明文、描述文、信件、报告 → 拒绝，告诉老师"写作骨架目前只针对议论文（argumentative essay）设计"
- **过于狭窄的专业话题**：如"comparing two specific Renaissance painters" → 拒绝或建议改成更普遍的题目
- **没有真正辩论性的题目**：如"Why is exercise important?" → 这是单边描述，不适合让步反驳型；建议改成 "Should daily exercise be mandatory for students?"
- **缺少考试 context 的"通用作文题"**：可以做，但要明确告诉老师默认按 IELTS 标准生成

**易出错的情况**：

- 种子论据 8 个全是正方的同义重复 → 重新生成，保证 4 个维度多样
- 给基础学生写的脚手架给了 IELTS Band 8 句式（如 not X but Y）→ 降级到 While X, Y
- 让步段的 given 用了反驳词 → 检查所有 given 是否符合该 slot 的功能
- 学生论据没有被注入到合适的 slot → 检查 buildSlots 的分配逻辑

## 完整示例

老师输入：

> 我要给雅思中级学生（目标 Band 6.5）出一道关于科技对教育影响的题，题型 Agree/Disagree，骨架让系统推荐。

Claude 的响应流程：

1. **Step 1**：需求完整。学生水平=中级，骨架=系统推荐，题型=Agree/Disagree。
2. **Step 2**：生成题目 "Some people believe that technology has improved the quality of education, while others argue it has created more distractions than benefits. To what extent do you agree?"
3. **Step 3**：生成 4 正 + 4 反种子论据，覆盖学习效果 / 资源获取 / 注意力 / 不平等 / 师生关系 / 评估真实性等维度。
4. **Step 4**：准备让步反驳型（默认）、单边强论型（强立场用）、双边平衡型（备选）三套骨架。
5. **Step 5**：为每个 slot 写 plus-one 脚手架，按中级水平 given:blank ≈ 50:50。
6. **Step 6**：定义每个 slot 的反馈规则。
7. **Step 7**：注入模板，输出 `writing-skeleton-technology-education.html`。

## 输出之后告诉老师什么

生成 HTML 之后，给老师以下信息：

1. **文件路径**：HTML 在哪
2. **题目摘要**：题目内容 + 推断的题型
3. **骨架概览**：默认推荐的骨架是哪个、备选骨架是哪些
4. **学生水平假设**：scaffold 难度（given:blank 比例）
5. **可调整提示**：
   - "如果觉得 given 太多 / 太少，告诉我，我可以调整难度"
   - "如果想换骨架推荐逻辑，告诉我"
   - "种子论据可以替换 / 增减"

## 设计细节备忘

- HTML 模板基于 EduOS 视觉系统（cream / dot-grid / hard shadow / Caveat 手写 / Space Mono 标签 / Crimson Pro 正文 / Noto Sans SC 中文）
- 五阶段流程不要简化：思考 → 脑暴 → 选骨架 → 写 → 反馈，这是 scaffolded writing 的认知顺序
- 论据注入是 plus-one 的关键体现：学生看见自己脑暴的内容出现在 slot 里，不是面对空白
- 反馈基于规则，不调用 LLM。原因：跑得快、可在静态 HTML 里用、反馈维度收敛
