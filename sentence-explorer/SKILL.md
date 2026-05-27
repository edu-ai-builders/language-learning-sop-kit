---
name: skill-sentence-explorer
description: 把英语长句（雅思/托福阅读真题里的复杂句、学术写作里的难句、外刊节选）转化成可交互的"长句解析器"HTML——让学生在 explore 模式下分阶段看清"主干 → 修饰层 → 完整句"的搭建顺序，再在 practice 模式下识别每个成分的句法角色，并在错选时收到针对性的认知反馈。当用户提供英语长句（带或不带翻译）、提到"长难句分析""长句拆解""句子结构""句法成分""主从复合句""分词短语""定语从句""讲一下这句话""帮学生看懂这句""把这段难句做成可视化""sentence breakdown""parse this sentence"等场景时触发。也适用于：托福雅思阅读真题难句单独拎出来精讲，外刊精读时建一组难句库，写作课讲"什么是高分长句"。本 skill 不只展示句子结构，而是产出一个能让学生从"看懂"到"自己识别"的两阶段练习系统。
---

# 长句解析器 · Skill

把英语长句转化成可交互的"长句解析器"HTML 练习系统。这套系统的核心命题：**让学生看见英语长句不是"一次性写出来的"，而是按"主干 → 修饰层 → 完整句"分阶段堆叠出来的**——理解了堆叠顺序，长句就不再令人窒息。

## 这个 skill 是什么 / 不是什么

**是**：一个把"一句或一组英语长难句" → "教学法落地的可交互 HTML"的转换器。生成的练习包含两个模式：
- **Explore 模式**：分 3 个阶段揭示句子（s1 主干 → s2 修饰层 → s3 完整句），鼠标悬停每个成分看到角色 + 中文 + 高分提示
- **Practice 模式**：从已学的句子中抽出特定成分（如"找主语"），学生点错时根据错选的类型给出**有诊断价值的解释**（不是简单的"错了"）

**不是**：
- 自动生成新的英语句子
- 改写学生写的英语句子
- 简单的语法标注工具（如果只是给词标 POS，不需要这个 skill）
- 单句翻译工具

输入是老师手里已有的长句。本 skill 的价值在于 **把句子的搭建顺序变成可见的认知过程**。

## 核心概念：7 类句法角色 + 3 阶段堆叠

### 7 类句法角色（type 字段）

每个 token（一个词或一个短语整体）必须被归为以下 7 类之一：

| type | 中文名 | 颜色 | 判断要点 |
|---|---|---|---|
| `subject` | 主语 | 红 | 句子里"谁/什么"。可以是名词短语、代词、动名词、不定式、名词从句 |
| `verb` | 谓语 | 蓝 | 主语执行的动作或状态。系动词 (is/remained/seem) 也算 |
| `object` | 宾语 | 绿 | 及物动词的接受者。回答"动词了什么/谁" |
| `clause` | 从句 | 紫 | 有独立主谓结构、由从属连词或关系词引导的整段 |
| `modifier` | 修饰语 | 黄 | 形容词、副词、分词短语、表语、不定式补语等"非介词的描述性成分" |
| `prep` | 介词短语 | 粉 | 介词 + 名词短语，作状语或后置定语 |
| `conj` | 连词 | 灰 | although / because / while / due to 等引导词本身 |

**判定优先级（从特殊到一般）**：

1. 这个 token 是不是**整段从句**（有自己的主谓）？→ `clause`
2. 这个 token 是不是**以介词开头的短语**？→ `prep`
3. 这个 token 是不是**单独的从属连词或介词性连接词**？→ `conj`
4. 在主句里它充当**主语 / 谓语 / 宾语**的核心吗？→ `subject` / `verb` / `object`
5. 都不是？→ `modifier`

**关键：把 modifier 当成"兜底类"**。表语 (predicative adj)、不定式补语 (to do)、分词短语 (Having done)、形容词等，都归 `modifier`。学生在 practice 模式选 modifier 答错时，针对性反馈会区分这些子类型。

### 3 阶段堆叠（stage 字段）

每个 token 必须标 stage = 1、2 或 3：

- **stage 1（主干）**：删掉之后句子就垮的成分。通常是 SVO 三件套 + 必要的表语/系动词组合。
- **stage 2（修饰层）**：让句子"长出来"的成分。常见状语、表语补语、并列结构、必要的限定。
- **stage 3（完整句）**：句子真正完整、所有细节到位时才显现的成分。常见定语从句、深层嵌套的介词短语、原因结果状语。

**判断方法**：删掉这个成分，句子的核心命题还能立住吗？
- 立得住，但失去具体性 → stage 2
- 立得住，但失去关键的关系/逻辑层 → stage 3
- 立不住，句子残缺 → stage 1

**易判错点**：
- 主语从句整体一定是 stage 1（它就是主语本身），即使内部很复杂
- Although / Because 引导的状语从句通常是 stage 2 或 3，因为删掉它主句仍然成立
- 复合形容词（peer-reviewed、long-held）不要单独拆出来，跟着它修饰的名词走

## 工作流（标准 6 步）

### Step 1: 接收和澄清输入

老师可能用以下任意一种方式提供句子：

- **粘贴一句长句**：最常见
- **粘贴一段文字**：要老师指明哪几句是想精讲的（不要把整段每句都做成 explorer，那样信息密度太低）
- **截图 / PDF**：先 OCR，提取干净的句子
- **只说"帮我做个长句解析"但没给句子**：必须问老师要具体的句子。不要自己生成，那不是本 skill 的设计场景。

**判断动作**：
- 没给具体句子 → 拒绝并向老师索要。"长句解析器是拆解已有的句子，不是自动生成新句子。请给我具体的英文长句（一句或几句都可以）。"
- 给的句子**太简单**（比如 "I like apples."）→ 提示老师"这句没有什么可以拆的，长句解析器适合 25 词以上、含从句或多层修饰的句子。"
- 给的是**多句但风格/难度差异大**→ 可以打包成一个 HTML，但 sentence label 要标清楚（如"句 1 · 学术写作 · 名词从句"、"句 2 · 雅思真题 · 倒装"）

### Step 2: 解析句子的句法结构

对每个句子，做以下分析：

1. **找主干**：先剥掉所有修饰，找到 SVO 或 SVC 骨架。
2. **找修饰层**：哪些成分给主语/动词/宾语加了具体信息？归到 stage 2。
3. **找深层结构**：哪些是定语从句、深嵌的介词链、原因结果状语？归到 stage 3。
4. **切分 token**：每个 token 是**短语级**的切片（不是词级）——主语从句一整段是一个 token，介词短语一整段是一个 token。

切分原则：
- **不要把语法上"分得清"的成分硬塞在一个 token 里**（如把主语和谓语合并）
- **不要为了 token 数量好看而把短语硬拆**（如把 "in the morning" 拆成 in / the morning）
- token 之间用 `{ text: " " }` 加空格分隔，让 HTML 渲染时词和词之间有正常间距
- 句末标点 `{ text: "." }` 单独成 token

### Step 3: 为每个 token 填充字段

每个 token 的完整字段：

```js
{
  text: "What scientists discovered",   // 显示给学生的英文
  type: "subject",                       // 7 选 1
  stage: 1,                              // 1 / 2 / 3
  role: "主语从句 Subject Clause",        // 悬浮提示里显示的中英双语角色名
  en: "What scientists discovered",      // 通常和 text 相同，但可以略
  zh: "科学家们发现的东西",                // 中文意思（精准的字面译）
  tip: "\"What\" 引导名词从句整体作主语..." // 老师的精讲点，1-2 句话
}
```

**role 字段命名建议**：用 "中文 + 英文" 双语，让学生同时熟悉术语
- "主语从句 Subject Clause" / "宾语从句 Object Clause" / "限定性定语从句 Relative Clause"
- "完成式分词短语 Perfect Participle Phrase"
- "让步状语从句 Concessive Clause" / "原因状语 Reason Adverbial"
- "系动词 Linking Verb" / "短语动词 Phrasal Verb"
- "表语 Predicative Adj." / "不定式补语 Infinitive Complement"

**tip 字段的写法**：
- 不要写"这是主语"——`role` 字段已经说了
- 要写**这个成分背后的认知线索**："how 引导宾语从句" / "过去完成时表示动作先于主句" / "without 引导反事实条件"
- 高频地点：分词短语的逻辑主语规则、过去完成时的"先于"含义、phrasal verb 的整体性、关系代词在从句里的角色
- 1-2 句话，别写成讲义

### Step 4: 写 translation / formula / stages

每个 sentence 还需要这三个字段：

**translation**：整句的精准中文翻译。不是逐词翻译，而是符合中文表达习惯的版本。学术句保留学术调，文学句保留韵律。

**formula**：句子的"结构骨架公式"，用 `[ ... ]` 包关键块，换行表示层级。例：
```
[ 名词从句(主语) ] + overturned + [ 宾语 ]
  修饰1: 地点状语 in the depths of...
  修饰2: 内容从句 of how... without sunlight
```
公式不必严格语法术语，重点是**视觉上让学生看到主干和修饰的层级**。

**stages**：3 个阶段的说明卡片。每个 stage 一句话，告诉学生这一阶段在加什么：

```js
stages: [
  { badge: "s1", label: "阶段 1 · 主干", desc: "<strong>主谓宾骨架</strong>：..." },
  { badge: "s2", label: "阶段 2 · 修饰层", desc: "加入<strong>地点状语</strong>：..." },
  { badge: "s3", label: "阶段 3 · 完整句", desc: "展开<strong>宾语内容从句</strong>：..." },
]
```

`desc` 字段可以用 `<strong>` 标签强调本阶段加进来的新结构名。

### Step 5: 设计 practice 模式的题目

对每个句子配 **2–3 道 practice 题**。每道题让学生点击句子中的某个成分，识别它的句法角色。

**选题原则**：
1. **target 必须是这句话里学生最容易认错的成分**——不要考"这是主语"（太简单），要考"这是主语从句"、"这是分词短语作状语"、"这是定语从句修饰 X"
2. **每句的 3 道题尽量覆盖不同 type**——比如一道考从句、一道考介词短语、一道考非谓语动词
3. **优先选 stage 2 / stage 3 的 token**——它们才是长句的难点

每道题的结构：

```js
{
  targetType: "subject",          // 学生需要选的正确 type
  qZh: "主语",                    // 中文题面
  qEn: "Subject",                 // 英文题面
  correct: {
    why: "<strong>...</strong> 是 ... 因为 ...",   // 正确解释（HTML）
    insight: "i+1 关键点：..."                       // 元认知提示
  },
  confusions: {
    verb:     "你选了谓语。谓语是...这里...才是谓语。",
    object:   "你选了宾语。宾语是...这里...是宾语。",
    clause:   "你注意到了这是个从句，但...",
    // 不需要列出所有 6 种 type — 只列学生**实际可能选错**的 3-5 种
  }
}
```

**confusions 字段的写法（最关键）**：
- 每条 confusion 不是简单"你错了" —— 是 **三段式诊断**：
  1. 承认学生的选择（"你选了 X"）
  2. 解释 X 应该是什么（"X 是 ..."）
  3. 指出正确答案在哪里（"这里 ... 才是 ..."）
- 如果学生的错选"方向是对的"（比如选了 modifier，但正确是 prep），要明确认可："你的方向是对的——介词短语确实是修饰语的一种！但更精确的分类是..."
- 不要列出所有 6 种 type 的 confusion——只列**这道题里学生实际可能误选的那几种**（通常 3-4 种就够了）

**correct.why 的写法**：
- 用 HTML 加粗关键短语（`<strong>...</strong>`）
- 引用句子原文（用 `<em>` 或代码块 `<code>` 突出）
- 1-3 句话，说清楚"为什么是这个 type"

**correct.insight 的写法**：
- 元认知层的提示——告诉学生**下次遇到这类结构怎么识别**
- 例："看到 What/That/Whether 开头的从句时，先问这是不是名词角色"
- 例："分词短语的逻辑主语必须和主句主语一致"
- 不要写空话，要写**可迁移的识别模式**

### Step 6: 生成 HTML

读取 `template.html`，把上面所有数据组装成两个 JavaScript 对象：

- `SENTENCES` 数组：每个元素是一个完整的 sentence 对象
- `PRACTICE_QUESTIONS` 对象：键是 sentence 的 id（数字），值是该句的题目数组

替换模板里的 `/* INJECT_SENTENCES */` 和 `/* INJECT_PRACTICE_QUESTIONS */` 标记，输出最终 HTML 文件。

**多句打包规则**：
- 老师给 1 句 → 也可以生成 HTML（但顶部的 sentence tabs 只有一个，体验略单薄）
- 老师给 3-5 句 → 最理想，每句一个 tab
- 老师给 8+ 句 → 提示"句数偏多，建议拆成两个 HTML 按主题/难度分组"

输出文件命名：`sentence-explorer-{topic}.html`，如 `sentence-explorer-ielts-passage-3.html` 或 `sentence-explorer-academic-difficulties.html`。

数据结构完整示例见 `example-data.js`，句法判定的边界情况见 `syntactic-roles.md`，practice 题目设计的更多模式见 `practice-design.md`。

## 完整示例

老师输入：

> 帮我把这句雅思阅读真题难句做成长句解析：
>
> "Although the government had invested billions of dollars in renewable energy infrastructure, the transition to clean energy remained painfully slow, due to political resistance and entrenched fossil fuel interests."

Claude 的响应流程：

1. **Step 1**：单句、25+ 词、含让步状语从句 + 主句 + 原因状语，标准复杂句，进入 Step 2
2. **Step 2**：
   - 主干（stage 1）：the transition to clean energy / remained / painfully slow
   - 修饰层（stage 2）：Although 让步从句
   - 完整句（stage 3）：due to ... 原因状语
3. **Step 3**：每个 token 填 type + role + zh + tip
   - `Although` → conj, "从属连词 Subordinating Conj."
   - `the government had invested...` → clause, "让步状语从句"
   - `the transition to clean energy` → subject, "主语 Subject"
   - `remained` → verb, "系动词 Linking Verb"
   - `painfully slow` → modifier, "表语 Predicative Adj."
   - `due to` → conj, "原因介词 Reason Prep."
   - `political resistance and...` → prep, "原因状语 Reason Phrase"
4. **Step 4**：
   - translation: 中文译文
   - formula: `[ 让步从句 Although... ] , [ 主语 ] + remained + [ 表语 ]\n  原因: due to [ 名词1 and 名词2 ]`
   - stages: 三阶段卡片
5. **Step 5**：设计 3 道 practice 题
   - 让步状语从句（target: clause）
   - 系动词（target: verb）
   - 原因状语短语（target: prep）
   - 每道题为 3-4 种可能误选写诊断反馈
6. **Step 6**：注入模板，输出 `sentence-explorer-renewable-energy.html`

## 边界与例外

**Skill 处理不了 / 应该转出去的情况**：

- **句子太短或语法过于简单**（如 "She is happy."）：告诉老师"长句解析器适合 25 词以上、含从句或多层修饰的句子。这句太简单，做出来对学生帮助有限。"
- **整段课文 / 整篇阅读**：拒绝处理整段，让老师指明"这段里哪几句是想精讲的难句"。原因：长句解析器是**精读工具**，不是泛读工具。
- **诗歌 / 文学修辞极强的句子**：可以做，但提示老师"诗歌句子可能不符合标准句法切分，要不要换一个学术 / 议论文的句子？"
- **中文句子 / 翻译题**：拒绝。"长句解析器只针对英语长句的句法结构。"
- **句子有明显语病**：先告诉老师"这句话第 X 部分有语法问题（如 dangling participle / 主谓不一致），要不要先修一下再做解析？"

**易判错的情况**：

- **`turned out to be` 这种 phrasal verb**：必须当一个整体 token，type = verb，role 标"短语动词"。**不要拆成 turned / out / to / be**。
- **主语从句**：整段是一个 token，type = subject，stage = 1（即使从句内部很复杂）。**不要把主语从句内部的"主语 + 谓语"再拆出来**——那会让学生看到两层主谓，混乱。
- **倒装句**：把倒装的成分按它的**语法角色**标 type，不按出现顺序。如 "Never have I seen..." 中 "Never" 是 modifier、"have I seen" 不要拆，按 SVO 标。可以在 tip 字段说明倒装。
- **省略句**：补出来后再切分。如 "Working hard, she finally..." 里 Working hard 的逻辑主语是 she，标 modifier + tip 解释分词逻辑主语。

## 教学法依据（写给老师）

这套"主干 → 修饰层 → 完整句"的三阶段分解不是经验直觉，背后的研究脉络：

- **Cognitive Load Theory**（Sweller 1988-）：长句之所以让学生窒息，是因为**所有信息同时涌入工作记忆**。把句子拆成可控的"块"，让认知负载分阶段释放——这是 CLT 在阅读教学里的直接应用。
- **Chunking in language processing**（Miller 1956, Ellis 2003）：母语者处理长句时是**短语级**而不是词级解析。本 skill 强制 token 是短语级，就是在训练学生形成这种"成块"的解析习惯。
- **Comprehensible Input (i+1)**（Krashen 1985）：每个句子的 tip 和 insight 字段，要给的是学生"踮一下能够到"的下一步知识——不是已知，也不是天书。
- **Metacognitive scaffolding**（Pressley & Afflerbach 1995, Schraw 1998）：practice 模式的 confusion 反馈不是"对错判定"，而是元认知层的"你刚才在想什么 → 应该怎么想"——这是迁移学习的关键。

## 输出之后告诉老师什么

生成 HTML 之后，给老师以下信息：

1. **文件路径**：HTML 在哪
2. **每句的难度估计 + 主要考点**：比如 "句 1（学术 · ★★★★☆）主要考主语从句和宾语内容从句"
3. **practice 题数量统计**：每句配了几道题、考了哪些 type
4. **使用建议**：
   - 给学生用之前，老师自己点一遍 explore 模式，确认 tip 和 insight 符合自己想强调的点
   - 学生先用 explore 模式"看懂"，再切到 practice 模式"自己识别"
   - practice 模式的反馈是按学生的**错选**给的——告诉老师注意观察学生最常选错的 type，那就是该班的薄弱点
5. **可调整提示**：
   - 如果觉得某个 stage 分得不对（如某成分应该在 stage 2 而不是 stage 3），告诉我可以调整
   - 如果觉得 practice 题太难/太简单，可以让我重新出题
   - 如果想要更多句子，可以继续加

## 设计细节备忘

- HTML 模板是**深色学术风**（深蓝底 / Libre Baskerville 衬线 + JetBrains Mono 等宽 + Noto Sans SC 中文）。**不要换风格**——这是 sop-kit 里"sentence/passage 精读类"工具的视觉标识。
- 阶段揭示的顺序是固定的 s1 → s2 → s3，不要允许学生跳着看（那会破坏"主干优先"的认知顺序）。
- practice 模式的反馈**不要给分数**——只给诊断。这套教学法不是要测学生"对错率"，是要让学生看见自己思考时被卡在哪。
- 句子 tab 顺序按老师给的顺序，**不按难度排序**（老师可能有自己的编排逻辑，比如按主题）。
