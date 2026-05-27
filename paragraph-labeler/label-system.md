# 标签体系参考：6 类 SL + 5 类 PL 的边界判定

本文档是 SKILL.md 的补充材料。这个标签体系是**锁定的**——Claude 在生成新篇章时不要扩展或修改，只用这 11 个标签。

理由：标签收敛是教学法资产。学生跨题练习时，要建立稳定的"修辞功能词汇表"——每次都用同一套标签，他们才能形成识别反射。如果每篇文章用不同标签，跨题积累就废了。

---

## 6 类句子级标签（SL）

### `bg` BG · 背景铺垫

**功能**：交代历史、语境、过去状态。**不表达立场**——只是搭舞台。

**典型例子**：
- "Before the internet, people relied on libraries..."
- "Traditionally, students learned through one-to-one apprenticeships."
- "In the early 20th century, education was primarily for the elite."

**信号词**：before / previously / traditionally / historically / once / in the past / decades ago

**和 CLAIM 的区别**：BG 不论证、不断言。如果一句话表达了"作者认为正确"的观点，它就是 CLAIM 不是 BG。

**和 EV 的区别**：BG 是语境（"曾经是这样"），EV 是支撑（"研究/案例证明这样"）。BG 没有"在论证什么"。

---

### `claim` CLAIM · 核心论点

**功能**：表达或暗示作者认为正确的观点。通常是一个**宽泛断言**，后续文本会为它提供支撑。

**典型例子**：
- "This democratization of knowledge carries profound implications for education."
- "Online learning, despite its convenience, fails to replicate the depth of in-person instruction."
- "The most pressing challenge of modern education is not access, but discernment."

**信号词**：suggests / argues / contends / has profound implications / is essential / must be / should be

**和 BG 的区别**：CLAIM 有争议（可以被反对）。判断方法：这句话能被一个理性的人提出反对吗？能 → CLAIM；不能（如"互联网普及了"）→ BG。

**和 MINI 的区别**：CLAIM 是全文级别的论点。MINI 只管本段，是段内推论。

---

### `ev` EVIDENCE · 论据证据

**功能**：用来支撑某个已提出的 CLAIM。**自己不表达立场**——只是支撑材料。

**典型例子**：
- "A Stanford study found that most students struggle to evaluate online sources."
- "Consider a student in rural Kenya who can now access free coding courses."
- "Sales of e-books rose 230% between 2010 and 2015."

**信号词**：a study found / research shows / for example / consider / according to / [具体数字]

**和 CLAIM 的区别**：EV 不论证，它举例或证明。如果一句话太具体、不能单独成为一个论点，它就是 EV。

**和 BG 的区别**：EV 在支撑某个具体观点；BG 只是提供语境。判断：它是在"证明一个观点"吗？是 → EV；只是"交代情况"→ BG。

---

### `qual` QUAL · 限定转折

**功能**：对某个论点进行复杂化、限定、反驳，或引入张力。

**典型例子**：
- "However, unlimited access is not without its drawbacks."
- "Yet this benefit comes at a cost."
- "Nevertheless, the divide between haves and have-nots has widened."
- "While these claims are compelling, they overlook one important factor..."

**信号词**：however / yet / but / nevertheless / nonetheless / not without / despite / although / on the other hand / while

**关键**：QUAL 是英语论述里最重要的"转向信号"——看到 QUAL，几乎一定能预测后面有 P-反驳段。

**和 CLAIM 的区别**：QUAL 是在回应已有论点（"前面说的不全对"），它本身不构成全文的主要立场。

**和 MINI 的区别**：MINI 是正向收尾；QUAL 是引入新的张力。方向相反。

---

### `mini` MINI-CLOSE · 段落小结

**功能**：段落内部的局部结论。对刚才所说的内容做总结或推论。**作用域仅限本段**。

**典型例子**：
- "Therefore, the teacher's role became largely irreplaceable."
- "In this way, schools became the primary engine of upward mobility."
- "Thus, the case for digital literacy training becomes self-evident."

**信号词**：therefore / thus / in this way / as a result / consequently / it follows that

**和 CLAIM 的区别**：MINI 只管本段；CLAIM 是全文级别。判断：这个总结管的是上面 2-3 句话，还是管全文？管段落 → MINI；管全文 → CLAIM。

**和 QUAL 的区别**：MINI 是"解决"（顺承前面）；QUAL 是引入新问题（转折）。

---

### `def` DEFINE · 概念定义

**功能**：明确解释或澄清某个术语的含义。**不在论证**——只是说明这个词是什么意思。

**典型例子**：
- "Digital literacy refers to the ability to evaluate online information critically."
- "By 'critical thinking,' we mean the capacity to identify hidden assumptions in arguments."
- "Asynchronous learning can be understood as instruction that does not require real-time interaction."

**信号词**：refers to / is defined as / means / can be understood as / by X, we mean / is the process by which

**和 BG 的区别**：DEF 是技术性的精确解释；BG 是更宽泛的情境交代。看是不是有"概念命名 + 定义结构"。

**和 CLAIM 的区别**：DEF 是中性的；CLAIM 表达一个可以被质疑的立场。

---

## 5 类段落级标签（PL · 自动推断）

学生不直接贴 PL 标签——系统从段落里的 SL 标签组合推断出来。但**写参考答案时**（refPL 字段），Claude 必须为每段选定一个 PL。

### `p-intro` P-引入

**典型 SL 组合**：以 BG 为主，可能含 DEF。**没有 CLAIM 或 QUAL**。

**功能**：搭舞台——告诉读者论证开始前我们在哪里。

**位置**：通常是文章第 1 段，有时第 1-2 段都是。

---

### `p-claim` P-论点

**典型 SL 组合**：含一个明显的 CLAIM 句（在段首作 topic sentence 或段末作总结）。可能有 BG 句作铺垫。

**功能**：抛出作者的核心主张，后续段落会为它支撑。

**位置**：常见于第 2 段（铺垫完背景后亮立场）或文章中段（重新定位论点时）。

---

### `p-develop` P-支撑

**典型 SL 组合**：以 EV 为主，可能含 MINI 作段尾推论。**没有 QUAL**。

**功能**：用具体证据支撑上方的 CLAIM。

**位置**：常见于文章中段。一篇文章可能有多个 P-支撑段。

---

### `p-complex` P-反驳

**典型 SL 组合**：**必含 QUAL**。可能跟着新的 EV 来支撑反驳。

**功能**：引入对前面论点的限定、反驳或张力。

**位置**：常见于文章中后段——铺垫完正面论据后开始"复杂化"。

**判定铁律**：只要一段含 QUAL，refPL 几乎一定是 P-反驳，不论里面有什么其他 SL。

---

### `p-synth` P-收尾

**典型 SL 组合**：含 MINI 作总结，可能含 CLAIM 作最终立场重申。

**功能**：综合论证收尾——给读者一个"我们走到哪了"的全景。

**位置**：通常是最后一段。

**和 P-支撑的区别**：P-支撑段里的 MINI 只管本段；P-收尾段里的 MINI 管全文。看位置（文末 → P-收尾）和措辞（"in conclusion" / "ultimately" / "neither…nor" → P-收尾）。

---

## 难判定时的优先级速查

| 段落特征 | 优先 refPL |
|---|---|
| 含 QUAL 句 | P-反驳 |
| 段首 / 段末有明显 CLAIM 句 | P-论点 |
| 大部分是 EV | P-支撑 |
| 文末段 + 含 MINI | P-收尾 |
| 都是 BG / DEF | P-引入 |

如果一段同时满足多条（如同时含 CLAIM 和 QUAL），按上表从上到下取**第一个匹配**。

---

## 不要做的事

1. **不要扩展标签**——只用这 6 个 SL + 5 个 PL。如果一句话不能归到这 6 类，要么说明这句不承担明显修辞功能（不标），要么说明文章不适合本 skill（改建议老师换文章或换工具）。
2. **不要给同一段标多个 refPL**——只能选一个主导功能。
3. **不要标全段每句**——SL_KEY 只标承担明显修辞动作的句子。一段标 1-3 条即可。
4. **不要用过短的 snippet**（如单个词 "However"）——学生在原文里框选时可能划到不同的范围。snippet 用 5-15 词。
5. **不要在 refChunk 写"过渡段"、"第 X 段"**——空话。要写本段在做什么。
6. **不要把 MINI 当 CLAIM**——这是最常见的判错点。MINI 只管本段。
