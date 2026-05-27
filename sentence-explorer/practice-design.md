# Practice 题目设计参考：怎么选 target、怎么写 confusion 反馈

本文档是 SKILL.md 的补充材料。Practice 模式是 sentence-explorer 教学法的核心：让学生**自己识别**句法成分，而不只是被动看讲解。题目设计的好坏直接决定教学价值。

## 选 target 的原则

每句配 2-3 道题。优先选符合以下条件的 token 作为 target：

### 优先级 1：长句的"难点结构"

学生最容易**认错**的结构。比如：

- **主语从句 / 宾语从句**（type=clause + role=主语从句/宾语从句）：学生常误认为是 modifier 或 prep
- **分词短语作状语**（type=modifier + role=分词短语）：学生常误认为是 verb 或 clause
- **phrasal verb**（type=verb + 短语动词）：学生常只看第一个词，认成简单动词
- **系动词**（type=verb + 系动词）：学生常以为后面接的形容词是宾语
- **定语从句**（type=clause + 定语从句）：学生常和 modifier 混淆
- **due to / owing to 类介词性连词**（type=conj + 原因介词）：学生常以为是连词或从句

### 优先级 2：覆盖不同 type

一句话的 3 道题不要全考同类。比如不要 3 道都考 clause——尽量覆盖 clause / prep / modifier / verb 中的 3 种。

### 优先级 3：避开"太明显"的成分

不要考：
- 简单代词主语（如 she / he / it）—— 学生几乎不会错
- 句末单个简单宾语 —— 太机械
- 普通介词短语作明显状语（如 "in 1990"）—— 没有诊断价值

例外：如果这就是初级学生的教学目标，那也可以考——但要明确告诉老师"这道题难度偏低"。

---

## 写 `correct.why` 的模板

三段式：

```
<strong>"原文片段"</strong> 是 [ role 名 ]，[ 它是什么/怎么构成 ]。

[ 1-2 句说明这个结构的特点 / 关键语法点 ]
```

例：

> **"that her professor had recommended"** 是限定性定语从句，修饰 "the research paper"，说明是哪一篇论文。
>
> "that" 是关系代词，在从句中充当宾语（省略了 that 也成立）。注意时态：*had recommended* 是过去完成时，表示推荐发生在主句（turned out）之前。

**要点**：
- 用 `<strong>` 加粗原文片段和关键术语
- 用 `<em>` 突出语法术语或对比点
- 用 `<code>` 突出关键单词或信号词
- 1-3 句话，不要写讲义

---

## 写 `correct.insight` 的模板

元认知层，写**学生下次遇到这类结构怎么识别**：

```
[ 信号特征 ]：[ 识别动作 / 反思动作 ]
```

例：

> **过去完成时（had + 过去分词）出现在从句中**，通常意味着从句动作发生得"更早一步"。这是一个重要的时态信号：帮助读者理解事件的先后顺序。

> 看到 **What / That / Whether** 开头的从句时，先问：这个从句是句子里的"名词"角色吗？如果是，它就是主语从句。

**避免空话**：不要写"要多读"、"要理解语境"。要写**可操作的具体动作**——圈某类词、问某个问题、做某种替换。

---

## 写 `confusions` 的三段式

每条 confusion 反馈是 **承认 + 解释 + 指路**：

```
你选了 X。
X 是 [ X 的定义 / 功能 ]。
这里 [ 实际 X 在哪 / 实际 target 是什么 ]。
```

例（学生在"让步状语从句"题里选了主语）：

> 你选了主语。主语是逗号后面的 "the transition to clean energy"。逗号之前的 although 从句是状语，不是主语；它为主句提供背景，而不是执行动作的主体。

---

## 处理"方向对了但不精确"的情况

学生可能选了一个**部分对**的答案。这时要明确**先认可方向**，再校正精度：

例（学生在"介词短语"题里选了 modifier）：

> 方向正确！这确实是修饰主句的成分。更精确地说，它是**原因状语短语**，由 due to 引导，说明主句结果缓慢的原因。记住 due to = because of + 名词。

例（学生在"定语从句"题里选了 modifier）：

> 方向对了！定语从句的功能就是修饰名词，所以它是一种修饰语。更精确地说，它是**定语从句**（relative clause），结构上有主谓，比普通修饰语更复杂。

**为什么这样做**：负面打击会让学生关闭思考。先认可方向，再精修分类，是 metacognitive scaffolding 的核心原则。

---

## confusion 字段的覆盖范围

**不要列出全部 6 种 type 的 confusion**。只列学生**实际可能选错**的几种。判断方法：

- 看 target 周围的 token 有什么 type
- 看 target 自己的"形似"——比如 phrasal verb 容易被认成 verb / modifier 的组合
- 看常见的"概念邻近"——modifier 和 prep 常混淆，clause 和 modifier 常混淆，subject 和 object 常混淆

通常 3-4 条 confusion 就够。覆盖不到的 type，学生很少选；列了反而冗余。

---

## 常见 confusion 配对参考

| target type | 学生最常选错的 type | 反馈关键点 |
|---|---|---|
| subject（主语从句） | clause / object / modifier | 强调"这个从句是句子的'名词角色'，不是被修饰的对象" |
| verb（系动词） | modifier / object | 强调"系动词把主语和表语连起来"，表语是 modifier |
| verb（phrasal verb） | subject / modifier | 强调"短语动词必须整体看，不要拆" |
| object | subject / modifier | 强调"宾语是动作的接受者，主语是发出者" |
| clause（定语从句） | modifier / prep | 强调"有独立主谓 = 从句，没有 = 短语" |
| clause（状语从句） | subject / verb / modifier | 强调"它是修饰整个主句的状语，但内部有主谓所以是从句" |
| modifier（分词短语） | verb / clause / subject | 强调"分词是非谓语动词，省略了主语" |
| modifier（表语） | object / verb | 强调"系动词后面是表语不是宾语" |
| prep（原因状语） | modifier / clause | 强调"prep + 名词，没有动词，所以不是从句" |
| conj（due to） | prep / conj 自身判错 | 强调"due to = because of，后接名词不接从句" |

---

## 不要做的事

1. **不要给学生评分**——practice 模式只给诊断，不给"正确率"或"等级"。
2. **不要把 confusion 写成讥讽语气**——"显然你没看清"、"这都不会"。所有反馈是中性、建设性的。
3. **不要在 confusion 里直接告诉学生正确答案的所有细节**——只指路（"这里 X 才是 ..."），具体的"为什么"留给 `correct.why`。否则学生答错时就把答案看完了，再选对答案就没有 reveal 的价值。
4. **不要为每道题都列 6 种 confusion**——多余且重复，3-4 种最合适。
5. **不要让 insight 字段重复 why 字段的内容**——why 解释这道题，insight 是可迁移的元认知模式。
