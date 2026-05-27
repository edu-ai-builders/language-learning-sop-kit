# 语言学习工作室 · SOP Kit

<p align="center">
  <img src="./assets/hero.svg" alt="Language Learning Studio SOP Kit" width="100%">
</p>

> **一套开源 AI Skill 工具集 —— 帮托福雅思独立老师 / 留学工作室，把手头的英语教学素材（阅读、长难句、选择题、写作题），一键变成有教学法支撑的可交互 HTML 练习工具。**
>
> 零代码门槛。粘贴素材，模型按 SKILL.md 走一遍 workflow，输出一个学生可以直接打开用的 HTML 文件。

---

## 为什么做这个 Kit

英语备考老师手里都有**「私房宝藏」**：

- 经过多年标注的雅思阅读真题
- 一句话能拆 20 分钟的长难句精讲笔记
- 每道选择题背后的「学生陷阱地图」
- 改了几百遍的写作骨架模板

但要把这些素材变成**学生能自己练**的工具，得会前端开发。这个 Kit 把这一步彻底打包了 —— 你出原料，LLM 按教学法直接产出工具。

---

## 4 个核心 Skill

| Skill | 干什么 | 教学法基础 |
|:---|:---|:---|
| **[sentence-explorer](./sentence-explorer/)**<br>长句解析器 | 把长难句拆成「主干 → 修饰层 → 完整句」3 个阶段。学生在 explore 模式看清搭建顺序，在 practice 模式自己识别成分，错选时拿到针对性诊断（不是简单的「错了」）。 | Cognitive Load Theory（Sweller）<br>i+1 Comprehensible Input（Krashen） |
| **[paragraph-labeler](./paragraph-labeler/)**<br>段落标注器 | 学生在英文原文上**自己框选并标注**句子级修辞功能（背景 / 论点 / 证据 / 限定 / 小结 / 定义），系统自动推断每段的段落级角色，再对比参考答案找出认知偏差。 | Discourse-level reading（Grabe, Koda）<br>Rhetorical moves analysis（Swales） |
| **[option-anatomy](./option-anatomy/)**<br>选项解剖器 | 把英语阅读 MCQ 的每个干扰项归到 **5 类陷阱**（范围扩大 / 细节偷换 / 过度推断 / 张冠李戴 / 比较反转），学生看见自己被哪类陷阱抓 + 多题练习后看到自己的错题模式仪表盘。 | Test-wiseness research（Millman et al.）<br>Distractor analysis（Haladyna） |
| **[writing-scaffolding](./writing-scaffolding/)**<br>写作骨架 | 议论文写作的 **5 阶段流程**：想 → 脑暴 → 选骨架 → 在 plus-one 支架下写 → 结构化反馈。学生的认知资源集中在「真正需要练的部分」，而不是「想从哪开头」。 | Vygotsky ZPD<br>Pressley cognitive strategy instruction |

---

## 30 秒上手

```bash
git clone https://github.com/edu-ai-builders/language-learning-sop-kit.git
cd language-learning-sop-kit
```

打开任意一个 `template.html` 直接看 demo —— **自带示例数据，无需任何环境**。

然后做你自己的工具：

1. 进入 skill folder（比如 `sentence-explorer/`）
2. 把 `SKILL.md` 内容粘贴给 Claude / GPT / Gemini，或在 Claude Code 里直接指向这个 folder
3. 把你的英文素材发过去（一句长句 / 一段阅读 / 一道题 / 一个写作题）
4. 模型按 SKILL.md workflow 生成 HTML，你直接在浏览器打开

---

## 真实使用示例

<details open>
<summary><b>示例 1 · sentence-explorer</b>（默认展开，看长什么样）</summary>

**老师输入：**

> 帮我把这句雅思真题难句做成长句解析：
>
> *"Although the government had invested billions of dollars in renewable energy infrastructure, the transition to clean energy remained painfully slow, due to political resistance and entrenched fossil fuel interests."*

**Claude 产出的 HTML 里包含：**

- **Explore 模式**：分 3 阶段揭示句子
  - 阶段 1（主干）：the transition to clean energy / remained / painfully slow
  - 阶段 2（让步从句）：Although the government had invested...
  - 阶段 3（原因状语）：due to political resistance and entrenched fossil fuel interests
  - 每个成分鼠标悬停看到中英角色名 + 中文意思 + 高分提示
- **Practice 模式**：3 道题
  - 让步状语从句（target: clause）
  - 系动词（target: verb）
  - 原因状语（target: prep）
  - 学生选错时按错选 type 给针对性诊断，比如选「主语」会被告知：*「逗号之前的 although 从句是状语，不是主语；它为主句提供背景，而不是执行动作的主体。」*

</details>

<details>
<summary><b>示例 2 · paragraph-labeler</b></summary>

**老师输入：**

> 帮我把这篇关于互联网对教育影响的 6 段短文做成段落标注器（雅思阅读节选）……（粘贴原文）

**产出的 HTML 让学生：**

1. 在原文上**自己框选**句子，贴 6 种标签之一（BG / CLAIM / EV / QUAL / MINI / DEF）
2. 标完后看「段落结构树」—— 系统自动把句子标签推断成段落级角色（P-引入 / P-论点 / P-支撑 / P-反驳 / P-收尾）
3. 切到「对比答案」视图，看自己的标注 vs 老师的参考答案，找出认知偏差
4. 每个标签都有「混淆边界提示」—— 比如「核心论点 vs 段落小结」的区别

</details>

<details>
<summary><b>示例 3 · option-anatomy</b></summary>

**老师输入：**

> 帮我把这道雅思题做成选项解剖器：
>
> 原文：*Recent studies have shown that moderate caffeine consumption — defined as 200 to 400 milligrams per day — appears to improve short-term memory in healthy adults under 60...*
>
> Q: According to the passage, which is true about caffeine and memory?
> A. Caffeine improves memory in all adults regardless of age.
> B. Moderate caffeine intake can enhance short-term memory in younger healthy adults.
> C. Drinking caffeine in the evening produces the strongest memory benefit.
> D. Researchers recommend caffeine as a treatment for memory loss.
>
> 答案：B

**产出的 HTML 里**，每个选项都被解剖：

- **A** → trap-1 范围扩大（含 *all* / *regardless*）
- **B** → 正确（同义改写链：consumption→intake / improve→enhance / under 60→younger）
- **C** → trap-2 细节偷换（morning 偷换成 evening）
- **D** → trap-3 过度推断（含强承诺动词 *recommend* / *treatment for memory loss*）

多道题打包后，顶部出现**「错题模式仪表盘」**：这个学生最常踩的陷阱是哪类？老师就知道该班的薄弱点在哪。

</details>

<details>
<summary><b>示例 4 · writing-scaffolding</b></summary>

**老师输入：**

> 我要给雅思中级学生（目标 Band 6.5）出一道关于科技对教育影响的题，题型 Agree/Disagree，骨架让系统推荐。

**产出的 HTML 让学生走 5 阶段：**

1. **思考**：看题目 + 解题思路提示
2. **脑暴**：选 4 个种子论据（正方 + 反方各 4 个候选）
3. **选骨架**：系统根据学生选的论据分布推荐骨架（让步反驳型 / 双边平衡型 / 单边强论型）
4. **写**：每个段落 slot 都带 **plus-one 脚手架** —— 中文 metacognitive 指令 + 学生论据自动注入 + 英文起句模板（given 灰色下划线 / blank 红色虚线）
5. **反馈**：基于规则的结构检查（用了让步信号词？有 "not X but Y" 句式吗？引了具体例子吗？）

</details>

---

## 怎么组合成「工作室 SOP」

<p align="center">
  <img src="./assets/workflow.svg" alt="Studio workflow composition" width="100%">
</p>

一个典型场景 —— 老师准备 6 周雅思课的某个 reading topic：

1. **paragraph-labeler** 让学生先看清整篇结构
2. **sentence-explorer** 精讲 3-5 句关键难句
3. **option-anatomy** 把对应的 MCQ 真题做成陷阱解剖
4. **writing-scaffolding** 做同主题的写作训练

4 个工具教学法一致、视觉风格统一，学生跨工具积累的认知模型可以迁移。

---

## 设计原则

#### 教学法优先，不是功能优先
每个 skill 对应一个有发表研究支撑的认知机制。标签体系（5 类陷阱 / 6+5 标签体系 / 7 句法角色 / 3 种骨架）是**锁定的**，老师不能在 skill 里自定义 —— 锁定是教学法资产，允许扩展会破坏学生跨主题的稳定心智模型。

#### 拒绝就是教学法
每个 SKILL.md 都明确「不做什么」。`option-anatomy` 没原文不分析；`paragraph-labeler` 不处理叙事文；`sentence-explorer` 不浪费工具位拆「She is happy.」。这些拒绝是教学法决策，不是技术限制。

#### 双视觉轨道
- **深色学术风**（Libre Baskerville + JetBrains Mono on 深蓝）—— `sentence-explorer`，精读 / 句法
- **米黄手写风**（cream + Caveat + dot-grid）—— 其他三个，阅读 / 题型 / 写作

学生看到颜色就知道这是哪类工具。扩展时不要混。

#### 中文为主
所有 SKILL.md workflow + 学生界面文案都是简体中文 —— 目标用户是中文母语的英语老师。模板里的英文是**教学素材本身**（待解析的句子 / 段落 / 选项），不要翻译。

---

## 仓库结构

```
language-learning-sop-kit/
├── README.md
├── CLAUDE.md                       # LLM 编辑本 kit 时遵循的规范
├── assets/                         # README 用的 SVG 图
├── sentence-explorer/              # Skill 01 · 长句解析器
├── paragraph-labeler/              # Skill 02 · 段落标注器
├── option-anatomy/                 # Skill 03 · 选项解剖器
├── writing-scaffolding/            # Skill 04 · 写作骨架
└── _archive/                       # 历史版本归档
```

**每个 skill folder 都是同一种 4 文件结构：**

```
{skill-name}/
├── SKILL.md          # 核心 workflow —— LLM 读这一份就能干活
├── template.html     # 带 /* INJECT_* */ 注入点的可交互 UI 模板
├── example-*.js      # 完整数据示例（带详细注释）
└── *.md              # 1-2 个 reference：标签体系 / 边界判定 / 题目设计模式
```

---

## 适合谁

**适合：**

- 托福 / 雅思独立老师、小型留学工作室
- 想做品牌化教学工具集的英语机构
- 教育 / AI 应用研究者 —— 这是 skill-based LLM 教育工具的参考实现

**不适合：**

- K-12 ESL 初级学生（4 个 skill 的认知要求假设 B2+）
- 会话课、口语 / 听力课（本 kit 是阅读 + 写作专用）
- 其他语种（标签体系是英语特化的）

---

## 贡献

欢迎 PR：

- 修复模板渲染 / 可访问性 / 移动端布局问题
- 新增 reference 文档，覆盖 SKILL.md 没说清的边界情况
- 翻译 SKILL.md workflow 到其他语言（模板和标签体系保持锁定）
- 按 4 文件标准结构新增 skill folder

以下 PR 会被拒绝：

- 扩展或改动锁定的标签体系
- 跨 skill 混用视觉风格
- 把任何 skill 的教学法变成「可配置参数」

详见 [`CLAUDE.md`](./CLAUDE.md)。

---

## License

[MIT](./LICENSE) —— 教学、商用、研究、二次开发，自由使用。
