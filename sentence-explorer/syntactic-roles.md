# 句法判定参考：7 类角色 + stage 归属 + 边界情况

本文档是 SKILL.md 的补充材料。当 Claude 在判定一个 token 的 type 或 stage 时遇到不确定情况，参考此文档。

## 7 类 type 的标志性例子

### `subject` 主语

主句中"谁/什么"执行动作，或被系动词描述。

- 简单名词短语：`The research paper turned out...`
- 代词：`She finally published...`
- 动名词：`Reading every day improves...`
- 不定式：`To master a language requires patience.`
- **名词从句（最常见的长句考点）**：`What scientists discovered overturned...` / `That he failed surprised everyone.`

**关键规则**：主语从句**整段是一个 token**，不要把从句内部的主谓再拆出来。

---

### `verb` 谓语

主语执行的动作或状态。

- 单个行为动词：`improved` / `discovered` / `challenged`
- 系动词：`is / was / remained / seemed / became / turned out (to be)`
- 短语动词（必须整体）：`turned out to be` / `gave up on` / `broke down`
- 助动词 + 主动词整体：`had invested` / `will be discussed`
- 副词修饰的动词：`completely overturned`（副词 + 动词整体作一个 token，type = verb）

**关键规则**：
- phrasal verb 必须当一个 token，**不要拆**
- "副词 + 动词" 通常一起标 verb（不要把副词单独拎出来标 modifier）

---

### `object` 宾语

及物动词的直接接受者。

- 名词短语：`her groundbreaking findings`
- 代词：`it / them`
- 动名词宾语：`enjoys reading novels`
- 不定式宾语：`decided to leave`
- 宾语从句：`believes that he is right` 中的整段 that 从句

**易判错**：
- 系动词后面不接宾语，接表语（标 modifier）
- 介词后面是介词宾语，整段标 prep，不要把介词宾语单独标 object

---

### `clause` 从句

有独立主谓结构、由从属连词或关系词引导的整段。

按功能分三类（都标 `clause`，在 role 字段区分）：

| 子类型 | role 写法 | 例子 |
|---|---|---|
| 名词从句作宾语 | 宾语从句 Object Clause | `believes that he is right` 中的 "that he is right" |
| 名词从句作主语 | 主语从句 Subject Clause | `What scientists discovered` |
| 定语从句 | 限定性定语从句 Relative Clause | `that her professor had recommended` |
| 状语从句 | 让步状语从句 / 时间状语从句 / 原因状语从句 / 条件状语从句 | `Although the government invested...` |

**关键规则**：
- 整段从句**是一个 token**，type = clause
- 引导从句的从属连词（although / because / while）单独是 conj，而**从句的内容**是 clause
- 但**关系代词 that / which** 不要单独拆出来——它和从句内容一起作一个 clause token

---

### `modifier` 修饰语（兜底类）

不属于其他 6 类的描述性成分都归这里。常见有：

| 子类型 | role 写法 | 例子 |
|---|---|---|
| 表语形容词 | 表语 Predicative Adj. | `painfully slow` / `surprisingly difficult` |
| 不定式补语 | 不定式补语 Infinitive Complement | `to understand` / `to read` |
| 现在分词短语 | 现在分词短语 Present Participle Phrase | `Working hard, she...` |
| 过去分词短语 | 过去分词短语 Past Participle Phrase | `Built in 1850, the bridge...` |
| 完成式分词短语 | 完成式分词短语 Perfect Participle Phrase | `Having spent a decade...` |
| 形容词作定语 | 定语形容词 Attributive Adj. | （通常不单独标，跟着名词走） |
| 条件状语（非介词） | 条件状语 Conditional Adverbial | `without sunlight`（虽然有 without，但功能是条件） |

**判定优先级**：先看是不是 clause / prep，都不是再归 modifier。

---

### `prep` 介词短语

介词 + 名词短语，整段一个 token。

- 地点：`in the depths of the ocean` / `at the library`
- 时间：`during the war` / `after the meeting`
- 方式：`by analyzing the data` / `with a smile`
- 后置定语：`a strong background in statistics` 中的 "in statistics"
- 内容介词：`of how life can survive`（of 引出 understanding 的内容）

**易判错**：
- `without sunlight` 严格说是 prep，但因为功能是"条件状语"，可以标 modifier + role 写"条件状语"。两种都可以，选更能突出教学点的那个。
- **复杂介词短语内部嵌套从句**（如 `of how life can survive without sunlight`）：整段是一个 prep token，role 标"内容介词 + 宾语从句"。**不要拆**——拆了学生会以为 of how 是两件事。

---

### `conj` 连词

引导从句或并列的单独词/短语。

- 从属连词：`although / because / while / when / if / since / unless`
- 并列连词（如果单独显示）：`and / but / or / yet`
- 介词性连词：`due to / owing to / because of / as a result of`
- 关系代词单独使用时：通常不单独标（跟着定语从句走），但**主语从句的 What 也可以单独标 conj** —— 看老师是否要强调这个引导词

**关键规则**：`due to` 是介词短语开头，不是连词，但功能上"连接原因"——可以标 conj，role 写"原因介词"。这是为了让学生在 practice 里能学到"due to vs because"的区别。

---

## stage 归属的标志性例子

### stage 1 主干

删掉句子就不成立。

- 简单句的主语 / 谓语 / 宾语
- 主语从句整体（即使内部复杂）
- 系动词 + 表语（系表结构里表语也是 stage 1）
- phrasal verb 整体

### stage 2 修饰层

让句子"长出来"，但删掉主句仍成立。

- 状语从句（Although... / Because...）
- 主语 / 宾语的后置介词短语定语
- 形容词修饰的副词（painfully 修饰 slow，跟着 slow 一起在主干 stage 1；但"非常 painfully"如果单独，标 stage 2）
- 现在分词 / 过去分词作状语
- 关键的不定式补语

### stage 3 完整句

句子"全部信息到位"。

- 定语从句（修饰名词的 that / which 从句）
- 嵌套的内容介词短语（如 of how... without sunlight）
- 原因 / 结果 / 让步的进一步状语层
- 长串的并列名词（如 "political resistance and entrenched fossil fuel interests"）

**判断方法（速查表）**：

| 删掉之后… | stage |
|---|---|
| 句子不成立 | 1 |
| 句子成立但失去关键限定 | 2 |
| 句子成立且基本意思不变，只丢细节 / 关系层 | 3 |

---

## 不要做的事

1. **不要词级拆分**——长句解析器的核心是**短语级 chunking**。`in the morning` 是一个 token，不要拆成 in / the morning。
2. **不要为了"完整"标全部成分**——纯空格 `{ text: " " }` 和标点 `{ text: "." }` 之外，每个有意义的 token 都要承担一个 type；但不要为了凑数额外加 token。
3. **不要把同一句话切成 30+ 个 token**——通常 8-15 个 meaningful token 就够。多了说明你在词级拆分。
4. **不要让 stage 1 超过句子长度的一半**——主干本来就该短。如果你发现 stage 1 占了大半，说明你把修饰层错放进主干了。
5. **不要在 tip 字段里写"这是主语"**——role 字段已经说了。tip 写的是**这个成分背后的认知线索**。
