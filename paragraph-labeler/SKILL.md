---
name: skill-paragraph-labeler
description: 把英语阅读篇章（雅思/托福阅读、外刊文章、学术节选）转化成可交互的"段落标注器"HTML——让学生在原文上做句子级的修辞功能标注（背景/论点/证据/限定/小结/定义），然后系统自动推断每段的段落级角色（引入/论点/支撑/反驳/收尾），并对比学生标注与参考答案，定位认知偏差。当用户提供英语阅读篇章、提到"文章结构""段落功能""文章逻辑""rhetorical move""信号词""topic sentence""转折段""阅读 mapping""帮学生看清文章结构""把文章做成可视化"等场景时触发。也适用于：托福雅思阅读真题做"文章宏观结构"训练、外刊精读做修辞标注、写作课让学生先读懂篇章结构再仿写。本 skill 不只展示文章，而是产出一个能让学生通过"主动标注 + 对比答案"训练 discourse-level reading 的练习系统。
---

# 段落标注器 · Skill

把英语阅读篇章转化成可交互的"段落标注器"HTML 练习系统。核心命题：**让学生在原文上做句子级修辞功能标注，从而看见文章的论证骨架**——文章不是一串句子，是一组有特定功能的"修辞动作"按顺序组合的结构。

## 这个 skill 是什么 / 不是什么

**是**：一个把"英语阅读篇章" → "可交互标注练习"的转换器。生成的 HTML 让学生：
1. 在原文上**自己框选句子**并贴 6 种句子级标签（BG/CLAIM/EV/QUAL/MINI/DEF）
2. 系统自动从句子标签**推断**每段的段落级角色（P-引入/P-论点/P-支撑/P-反驳/P-收尾）
3. 切到"对比答案"视图，看自己的标注 vs 参考答案，发现自己把哪类句子认错了

**不是**：
- 单纯的阅读理解题工具（如果要做选择题，用 `option-anatomy` skill）
- 自动生成文章 / 改写文章的工具
- 给学生喂答案的标注展示（学生必须自己先标，才能切到对比视图）
- 词汇 / 句法分析工具（如果要拆单句，用 `sentence-explorer` skill）

输入是老师手里已有的英语篇章。本 skill 的价值在于 **把"文章结构"从一个模糊的、需要老师反复讲的概念，变成学生可以自己练、自己对答案的过程**。

## 核心概念：6 类句子标签 + 5 类段落标签

**这是一个锁定的标签体系**。不允许老师在 skill 里扩展或修改标签——理由：标签收敛是教学法资产，学生跨题练习时才能形成稳定的"修辞功能词汇表"。如果老师有特殊场景需要的新标签，需要单独定制一个变体 skill，而不是改 skill。

### 6 类句子级标签（SL · sentence-level）

学生在原文上框选句子后贴这些标签：

| id | 短名 | 中文 | 功能 | 信号词举例 |
|---|---|---|---|---|
| `bg` | BG | 背景铺垫 | 交代历史 / 语境 / 概念铺垫，不表立场 | before / previously / traditionally / historically |
| `claim` | CLAIM | 核心论点 | 表达作者立场，是后续会被支撑的主张 | suggests / argues / has profound implications |
| `ev` | EVIDENCE | 论据证据 | 具体案例、研究、数据，用来支撑某个 claim | a study found / for example / consider |
| `qual` | QUAL | 限定转折 | 限定 / 反驳 / 引入张力 | however / yet / but / not without / nevertheless |
| `mini` | MINI-CLOSE | 段落小结 | 段落内的局部收尾或推论（**作用域仅本段**） | therefore / thus / in this way |
| `def` | DEFINE | 概念定义 | 解释 / 澄清术语含义 | refers to / means / is defined as / can be understood as |

### 5 类段落级标签（PL · paragraph-level，自动推断）

学生不直接贴这些标签——系统从段落里句子标签的组合推断出来：

| id | 短名 | 中文 | 典型句子标签组合 |
|---|---|---|---|
| `p-intro` | P-引入 | 引入话题 | 以 BG 为主 |
| `p-claim` | P-论点 | 提出论点 | 含一个明显的 CLAIM |
| `p-develop` | P-支撑 | 展开支撑 | 以 EV 为主，可能含 MINI |
| `p-complex` | P-反驳 | 引入反驳 | 含 QUAL，可能跟着新的 EV |
| `p-synth` | P-收尾 | 综合收尾 | 含 MINI 但作用域是全文（通常文末） |

**关键判定原则（写参考答案时遵守）**：

1. 一段如果同时含 CLAIM 和 EV，主导功能看哪个更"段落级"——通常 CLAIM 在段首/段末作为 topic sentence 时段落是 P-论点；CLAIM 在段中且大部分是 EV 时段落是 P-支撑。
2. QUAL 出现 = 段落几乎一定是 P-反驳（这是英语论述里 QUAL 的核心信号价值）
3. 文末段含 MINI 通常是 P-收尾，文中段含 MINI 通常仍是 P-支撑
4. 全段是 BG = P-引入；全段是 DEF = 通常归 P-引入或单独标 P-支撑（看 DEF 是为引出后续论点还是支撑已有论点）

## 工作流（标准 5 步）

### Step 1: 接收和澄清输入

老师可能提供：

- **完整文章**：5-7 段最理想
- **节选**：必须告诉老师"段落标注器需要至少 4 段连续文本，少于 4 段段落结构推断没意义"
- **截图 / PDF**：OCR 后再处理
- **只描述主题**：拒绝，"段落标注器是拆解已有篇章，不是生成新文章。请给我具体的英语原文。"

**判断动作**：
- 不到 4 段 → 让老师补全或选更长的段落
- 多于 10 段 → 提示"段数偏多，学生标注会疲劳。要不要按主题拆成两个 HTML？"
- 段落之间逻辑断裂明显（如多个互不相关的小段） → 提示"这些段落之间逻辑跳跃，不是连贯的 discourse，可能不适合做段落标注。"
- 非英语 / 中文文章 → 拒绝，"段落标注器只针对英语阅读篇章的修辞结构。"

### Step 2: 切分段落

把原文切成段落数组。每段一个对象：

```js
{
  id: 0,                                  // 数字 id 从 0 开始
  text: "完整段落文本（英文）",
  refPL: 'p-intro',                       // 参考答案：段落级标签
  refChunk: '本段功能的中文短描述'           // 显示在段落侧边的小标签
}
```

**切分原则**：
- 按原文段落天然分段，不要合并或拆分
- 段落首尾的空白和换行清理掉
- 如果原文有标题、小标题，可以单独成段，refPL 标 'p-intro' + refChunk 写"小标题"

### Step 3: 确定每段的 refPL（段落级参考答案）

按"核心概念"小节的判定原则，给每段贴一个 PL 标签。

**关键决策**：每段只能选一个 refPL，选**主导功能**的那个。如果一段功能确实混合，按以下优先级取：
1. 出现 QUAL → P-反驳（反驳的修辞动作最显眼）
2. 出现 CLAIM 且段落主体围绕它展开 → P-论点
3. 出现 MINI 且在文末 → P-收尾
4. 大部分是 EV → P-支撑
5. 都是 BG/DEF → P-引入

**refChunk 字段的写法**：8-15 字的中文概括，告诉学生"这段在做什么"。例：
- "互联网改变信息获取方式" / "知识民主化冲击课堂模式" / "肯尼亚学生编程案例"
- 不要写"第一段"、"过渡段"——这种空话没有诊断价值

### Step 4: 写句子级参考答案（SL_KEY）

对每段，找出**关键的句子片段**（不是全段每句都标，只标承担明显修辞功能的句子），写入 SL_KEY 数组。

每条 SL_KEY 是一个 4 元数组：`[paraId, snippet, sl, reason]`

```js
[0, 'before its widespread adoption', 'bg', '用了历史对比手法，交代互联网普及之前的背景']
```

字段说明：
- `paraId`：段落 id（数字）
- `snippet`：句子里能让学生在原文中**唯一匹配**到的片段（5-15 词）—— 学生框选时只要选中包含这个 snippet 的范围，就算标对。**不要用整句**——太长容易导致学生框选范围不一致。
- `sl`：6 类 SL 标签之一
- `reason`：1 句中文说明，告诉学生"这句话为什么是这个标签"。优先用"用了 X 信号词"或"对应 Y 修辞动作"的句式。

**SL_KEY 的密度原则**：
- 每段标 1-3 条关键句，**不要标全段每句**
- 优先标**承担明显修辞功能**的句子（含信号词、表立场、引数据）
- **不标过渡句、纯描述句**——它们没有教学诊断价值
- 总共 5-12 条 SL_KEY 比较合适（4-6 段的文章）

### Step 5: 生成 HTML

读取 `template.html`，把 `PARAGRAPHS` 数组和 `SL_KEY` 数组替换进 `/* INJECT_PARAGRAPHS */` 和 `/* INJECT_SL_KEY */` 标记，输出最终 HTML。

**不要替换** SL / PL / REASON_CHIPS / LABEL_BOUNDS 这些常量——它们是锁定的教学资产，模板里已经写好。

输出文件命名：`paragraph-labeler-{topic}.html`，如 `paragraph-labeler-internet-education.html`。

数据结构完整示例见 `example-data.js`，6+5 标签体系的边界判定见 `label-system.md`。

## 完整示例

老师输入：

> 帮我把这篇关于互联网对教育影响的短文做成段落标注器，5 段，雅思阅读节选。

（粘贴 5-6 段英文文章）

Claude 的响应流程：

1. **Step 1**：5 段英文连贯文章，符合条件，进入 Step 2
2. **Step 2**：切分为 6 段 PARAGRAPHS（含一个文末综合段）
3. **Step 3**：判定每段 refPL
   - 段 1：以 "Before the internet..." 开头，大量历史对比 → P-引入
   - 段 2：含 "carries profound implications" → P-论点
   - 段 3：以肯尼亚学生案例展开 → P-支撑
   - 段 4：含 "However, ... is not without drawbacks" + Stanford 研究 → P-反驳
   - 段 5：含 "the solution lies not in restricting but in teaching..." → P-论点（重新定位）
   - 段 6：含 "In conclusion ... neither wholly positive nor negative" → P-收尾
4. **Step 4**：写 SL_KEY（约 7-8 条）
   - 段 1：'before its widespread adoption' → bg
   - 段 2：'democratization of knowledge carries profound implications' → claim
   - 段 3：'student in rural Kenya' → ev
   - 段 4：'is not without its drawbacks' → qual
   - 段 4：'Stanford researchers found' → ev
   - 段 5：'solution lies not in restricting' → claim
   - 段 6：'neither wholly positive nor negative' → mini
5. **Step 5**：注入模板，输出 `paragraph-labeler-internet-education.html`

## 边界与例外

**Skill 处理不了 / 应该转出去的情况**：

- **段数不足 4 段**：拒绝，段落结构推断需要至少 4 段
- **议论文以外的体裁**：
  - **叙事文 / 小说**：标签体系不适用（没有 CLAIM / EV 这种论述功能）。拒绝，"段落标注器针对论述性 / 议论性英语篇章设计。叙事文需要不同的标签体系（如 setting / event / resolution）。"
  - **说明文（如纯科普介绍）**：可以做，但有些段落会缺少 CLAIM，更多是 BG + DEF + EV。生成前提示老师"这是说明文，标签分布会偏向 BG/DEF/EV，没有明显的 CLAIM/QUAL"。
  - **书信 / 邮件**：拒绝
- **诗歌 / 文学**：拒绝
- **中文阅读**：拒绝
- **段落之间逻辑跳跃**：拒绝或建议老师选连贯篇章

**易判错的情况**：

- **第一段同时是 BG 和 CLAIM**：很多议论文第一段先铺背景再亮立场。这种情况：句子级 SL_KEY 把 BG 句和 CLAIM 句**分别标出来**；段落级 refPL 看哪个更主导——通常如果 CLAIM 是段末的明显总结句，refPL = P-论点；否则 refPL = P-引入。
- **段落以例子开头但其实是 CLAIM**：注意区分"例子作为铺垫"（标 bg）和"例子作为论据"（标 ev）。判断方法：这个例子前面有没有 CLAIM？有 → ev；没有，例子本身就是想引出主张 → bg。
- **段落小结看起来像核心论点**：MINI-CLOSE 只管本段（"therefore the teacher's role became central"），不要标成 claim。区分：CLAIM 是全文级别的主张，MINI 是段落级别的局部推论。
- **DEFINE 和 BG 混淆**：DEFINE 是精确解释一个术语（"X refers to ..."），BG 是更宽泛的语境铺垫。看是不是有"概念命名 + 定义"的明确结构。

## 教学法依据（写给老师）

这套标签体系不是凭空设计，背后的研究脉络：

- **Discourse-level reading instruction**（Grabe 2009, Koda 2005）：第二语言阅读教学的关键瓶颈不是词汇 / 语法，而是 **discourse-level structure awareness**——学生能逐句读懂，但读完一篇文章说不清作者在论证什么。本 skill 直接针对这个瓶颈。
- **Rhetorical moves analysis**（Swales 1990 起的传统）：学术论文结构可以分解为可识别、可教的"修辞动作"序列（如 introduction 段的 Move 1 = establishing territory, Move 2 = establishing niche, Move 3 = occupying niche）。本 skill 是 Swales 思想在 ESL 阅读教学的简化版。
- **Active annotation as learning**（Marshall 1997, Marin 2017）：学生在原文上**主动框选并贴标签**比被动阅读的留存率高 40%+。本 skill 强制 Stage 1（学生自己标）→ Stage 2（看答案）的顺序，就是为了这个效果。
- **Metacognitive scaffolding**（Schraw & Moshman 1995）：对比"学生标注 vs 参考答案"，能让学生看见自己**把哪类句子认错了**——这是元认知层的训练，比单纯讲解高出一个层次。

## 输出之后告诉老师什么

生成 HTML 之后，给老师以下信息：

1. **文件路径**：HTML 在哪
2. **文章结构概览**：列出 N 段，每段的 refPL + refChunk
3. **SL_KEY 数量**：标了几条关键句子，覆盖了哪些 SL 标签
4. **使用建议**：
   - 让学生**先用学生模式**完整标完所有段落，再切到老师模式看答案
   - 不要事先告诉学生答案——剥夺了"主动标注"的认知价值
   - 学生标完后，老师重点讲他们**漏掉**或**标错**的句子，那是文章结构的真正难点
5. **可调整提示**：
   - 如果觉得某段的 refPL 应该是别的，告诉我可以改
   - 如果觉得 SL_KEY 标太少 / 太多，可以增减
   - 段落顺序按原文顺序，不要重排

## 设计细节备忘

- HTML 模板用**米黄色纸张 + 手写感**的视觉风格（Caveat 手写体 + 多彩标签色）。**不要换**——这是 sop-kit 里"阅读类工具"的视觉标识，和 sentence-explorer 的深色学术风互补。
- 标签的**颜色固定**（BG 蓝 / CLAIM 绿 / EV 紫 / QUAL 橙 / MINI 青 / DEF 棕）——学生在跨题练习中需要颜色作为视觉锚点。
- 学生模式默认开启，老师模式（对比答案）需要主动切换——这是 active annotation 的教学法核心。
- 不要在学生模式里给"对错提示"。所有评估都在切到老师模式时才出现。
