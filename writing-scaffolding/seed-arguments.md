# 种子论据生成参考：如何为一个题目生成高质量的 4 正 + 4 反

种子论据是学生 Stage 2 脑暴的"思考起点"。它们不是答案，是引导学生思考的脚手架。本文档帮助 Claude 生成高质量的种子论据。

## 核心原则

**4 个论据 = 4 个不同的思考维度**

不是"4 个支持同一观点的不同表述"，而是"4 个不同切入角度"。这样学生看到种子时，第一反应是"哦，这道题原来可以从这么多角度想"，而不是"嗯，这 4 个都差不多"。

## 论据维度参考（按学科 / 视角）

以下维度可以混搭，每个题目挑 4 个最相关的：

**经济维度**：成本 / 收益 / 创新 / 就业 / 分配
**社会维度**：公平 / 包容 / 凝聚 / 阶级 / 平等
**环境维度**：污染 / 资源 / 生态 / 长期可持续
**文化维度**：价值观 / 传统 / 身份认同 / 多样性
**心理维度**：动机 / 自尊 / 压力 / 认知发展
**政治维度**：政策可行性 / 执行力 / 民意 / 国际关系
**教育维度**：学习效果 / 公平获取 / 师生关系 / 评估
**技术维度**：可行性 / 创新潜力 / 风险 / 普及性
**伦理维度**：道德义务 / 权利 / 自由 / 责任
**实用维度**：方便程度 / 效率 / 时间成本

## 种子论据的质量标准

### 标准 1：具体

**差**：
- "Has many benefits"（太空）
- "Is good for society"（太空）

**好**：
- "Reduces ocean and landfill pollution"
- "Forces innovation in sustainable materials"
- "Creates jobs in renewable energy sectors"

判断标准：能不能在论据里找到至少一个 **具体的名词或动词**？没有 → 太空。

### 标准 2：可论辩

每个论据自己必须是 **有人会反对的**。如果是普世共识，那就不是论据。

**差**：
- "Education is important"（没人反对）

**好**：
- "Mandatory second-language learning improves cognitive flexibility"（有人反对：研究证据不一致）

### 标准 3：长度匀称（8-15 词）

- 太短（≤5 词）："Helps the economy" → 没有信息密度，学生展不开
- 太长（≥20 词）：抢走了学生扩展的认知空间，他不需要扩展了

理想：8-15 词，含一个核心动词 + 1-2 个修饰

### 标准 4：维度多样

4 个正方种子 ≠ 4 个不同的具体表述

应该是 4 个不同的论证维度。如下例：

**差（同一维度的 4 个变体）**：
- Reduces plastic pollution
- Cuts down on plastic waste
- Decreases plastic in oceans
- Prevents plastic accumulation

**好（4 个不同维度）**：
- Reduces ocean and landfill pollution（环境）
- Forces innovation in sustainable materials（经济/技术）
- Protects marine and wildlife ecosystems（生态）
- Signals long-term environmental commitment（价值/政治）

### 标准 5：难度匹配

**基础学生**（IELTS 5-6 / 中考）：
- 用常见词：reduce, help, important, benefit, problem
- 短句：Reduces plastic pollution / Hurts small businesses

**中级学生**（IELTS 6-7 / 高考）：
- 中级词汇：mitigates, undermines, alleviates, foster
- 中等长度：Disproportionately burdens low-income consumers

**高级学生**（IELTS 7.5+ / GRE）：
- 学术词汇：exacerbates, contingent on, predicated upon
- 复合论述：Predicated upon assumptions about consumer rationality that empirical research disputes

## 不同立场题目的论据生成

### Agree/Disagree 题
正反对等，4 正 + 4 反

### Discuss Both Views 题
正反对等，4 正 + 4 反，但都要写得"看起来合理"

### To What Extent 题
也是 4 正 + 4 反，但学生可能选择部分同意 / 完全同意 / 完全不同意 —— 论据要支持多种立场

### Problem/Solution 题（不适用此 skill）
本 skill 专注于"两方对立"的议论文。问题解决型用不同的骨架，告诉老师"建议另起一个工具"。

## 论据生成的步骤

收到题目后，按以下步骤生成种子论据：

**Step 1**：识别题目的核心争议点
   "Should governments ban single-use plastics?" → 争议点是"政府强制干预 vs 市场/个人自由"

**Step 2**：列出至少 6-8 个潜在维度
   环境、经济、社会公平、商业、执行可行性、政治、技术、文化

**Step 3**：从这些维度里挑 4 个最相关的，每个写一个正方论据

**Step 4**：用同样的维度写 4 个反方论据
   注意：4 个反方不一定要完全对应 4 个正方的维度。可以是其他维度的反对意见。

**Step 5**：检查
- 4 个论据是不是同一论点的变体？→ 重写
- 每个论据是不是有具体内容？→ 重写
- 难度是不是匹配学生水平？→ 调整
- 是不是有 "stance reversal trap"（同一个论据可以两面解读）？→ 重写

## 常见错误及修正

### 错误 1：种子有立场偏倚（biased seeds）
**问题**：正方种子写得很有力，反方种子写得很弱。
**修正**：把两边都当作"有人会真心支持的观点"来写。即使你自己不同意反方，也要把它写得让人能理解。

### 错误 2：种子写成了答案
**问题**：种子论据已经把整个论证展开了，学生没什么可加的。
**修正**：种子是"切入点"，不是"完整论述"。让学生自己扩展。

### 错误 3：种子用了模板套话
**问题**："Has positive economic impact" / "Causes social problems"
**修正**：换具体内容。"Creates jobs in renewable energy sectors" / "Disproportionately burdens low-income consumers"

### 错误 4：种子论据数量不够灵活
**问题**：所有题目都给固定 4+4，有时候反方就是很难想出 4 个。
**修正**：可以给 4+3 或 3+4，但至少 6 个论据。生成时告诉老师"这道题反方论据较少，因为...，建议骨架推荐时优先单边强论型"。

## 完整示例：从主题到种子论据

老师输入："Should AI tools be allowed in school exams?"

**Step 1 识别争议**：技术工具改变评估真实性 vs 学习模式与时俱进

**Step 2 列出维度**：
- 学习效果
- 评估公平性
- 教育创新
- 数字鸿沟
- 教师角色
- 学生能力培养
- 考试可信度
- 现实就绪度

**Step 3 正方种子（挑 4 个）**：
- Reflects how students will actually work in the real world（现实就绪度）
- Allows assessments to test higher-order thinking instead of memorization（学习效果）
- Reduces the cognitive load of routine tasks（学习效果）
- Aligns education with the tools students already use daily（教育创新）

**Step 4 反方种子（挑 4 个）**：
- Undermines the assessment of students' independent abilities（考试可信度）
- Widens the gap between students with and without AI access（数字鸿沟/公平性）
- Encourages over-reliance and weakens fundamental skills（学生能力培养）
- Makes academic integrity harder to define and enforce（执行可行性）

**Step 5 检查**：
- 维度都不同 ✓
- 都具体 ✓
- 难度中级 ✓（适合 IELTS 6.5-7.0 学生）
- 反方论据写得有力 ✓（不偏倚）

OK，可以注入到 HTML。
