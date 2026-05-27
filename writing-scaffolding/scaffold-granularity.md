# 脚手架颗粒度参考：plus-one 的 given/blank 分配

本文档帮助 Claude 在生成 scaffoldText 时决定 **哪些部分预填（given）、哪些部分留空（blank）**。颗粒度由 **学生水平** 和 **slot 的功能类型** 共同决定。

## 核心原则：plus-one

支架的目的是 **替学生承担当下不该卡住的那一步**，让他的认知资源集中在真正需要练的部分。

什么是"不该卡住"？英语二语学生的常见低阶卡点：
- 不知道段落怎么开头
- 不知道用什么过渡词
- 不知道怎么从让步过渡到反驳
- 不知道怎么把抽象论据扩展成完整句子

这些都该 given。

什么是"真正需要练"？
- 把自己的论点用英语完整表达
- 想具体例子
- 把论证升华到价值层面
- 在指定句式里填入有意义的内容

这些都该 blank。

## 学生水平对应的 given:blank 比例

### 基础水平（IELTS 5.0-6.0 / TOEFL 60-80 / 中考冲刺）

**given ≈ 65-70%**

特点：
- 几乎整个句子骨架都预填
- 学生只填关键的几个内容词
- 词汇用最常见的（important / significant / many / often）
- 避免高级句式（not X but Y / it is X that...）

示例（Concession 段）：
```
"It is true that [反方观点]. This is especially valid 
when [简短条件] because [简短理由]."
```
- given: "It is true that"、"This is especially valid when"、"because"
- blank: 反方观点、条件、理由（每个都很短）

### 中级水平（IELTS 6.0-7.0 / TOEFL 80-100 / 高考）

**given ≈ 45-55%**

特点：
- 关键句式给（如 It is true that / However）
- 内容留空但有提示（如 [把论据扩展成完整句子]）
- 可以引入中级句式（While X, Y）
- 鼓励学生尝试 1-2 个高级句式

示例：
```
"It is true that [把反方论据扩展成英语句子]. 
This concern is especially valid in [一个狭窄的场景]."
```

### 高级水平（IELTS 7.5+ / TOEFL 100+ / GRE）

**given ≈ 20-30%**

特点：
- 只给最关键的句法支架
- 鼓励学生自己选过渡词、自己组织句式
- 多个 blank 不给具体提示，让学生自己判断
- 可以引入 Band 8+ 标志手法（not X but Y / X is not A; rather, B）

示例：
```
"[让步信号词], [把反方论据扩展并限定]. 
[范围限定句]."
```

## slot 类型对应的 given 优先级

不同 slot 类型对 given 的需求不同：

### Hook + Position（开头）
**given 优先**：
- 议题"郑重化"句式：The question of whether... / The debate over...
- 让步式立场句式：While some argue X, I believe Y
- 让步预告：(For three key reasons)

**blank 优先**：
- 议题描述（学生自己想）
- 学生的立场（核心认知动作）

### Concession（让步）
**given 优先**：
- 承认信号词：It is true that / Critics make a valid point
- 范围限定句式：This is especially valid in / This argument carries weight when

**blank 优先**：
- 把反方论据用英语表达（如果不是从论据池注入）
- 狭窄场景的具体描述

### Rebuttal（反驳）
**given 优先**：
- 转折词：However / Nevertheless / Yet
- "rests on" 类批评句式：this view rests on / overlooks / fails to consider
- "not X but Y" 句式（高级学生）

**blank 优先**：
- 对方的逻辑漏洞具体是什么
- 你的主张的具体内容

### Evidence（举例）
**given 优先**：
- 举例引入：Consider, for example / A case in point is
- 归纳过渡：This demonstrates that / These cases show that

**blank 优先**：
- 具体案例（地名 / 数据 / 研究）
- 归纳到主张的具体表述

### Synthesis / Reaffirm（结尾）
**given 优先**：
- 总结信号：In conclusion / Ultimately
- 升华句式：A society that X invests in Y

**blank 优先**：
- 简短承认让步的内容
- 升华到的价值（最难，最值得练）

## 颗粒度判断速查表

| 学生水平 | given 比例 | scaffoldTip 写得多详细 |
|---------|----------|-------------------|
| 基础 | 65-70% | 详细，每个 blank 都说"填什么类型的内容" |
| 中级 | 45-55% | 适中，关键 blank 说提示 |
| 高级 | 20-30% | 简短，只提示最关键的高分技巧 |

## 错误的 scaffold 例子（要避免）

**错误 1：too few given，等于没支架**
```
"In conclusion, [学生写]"
```
学生还是面对空白。

**错误 2：too many given，等于填空模板**
```
"In conclusion, while critics may argue against [X], 
the benefits of [Y] far outweigh any drawbacks 
because [Z]."
```
学生只填名词，没有任何认知动作。

**错误 3：given 和 slot 功能不匹配**
让步段用了反驳词（However）做 given —— 这是配错了 slot 类型。

**错误 4：blank 提示太抽象**
```
[相关内容]  ← 学生不知道要写什么
```
正确：
```
[把反方论据扩展成完整英语句子]  ← 明确告诉学生这个 blank 要做什么
```

## 颗粒度的动态调整

如果老师给了学生作文样本，可以做更精确的调整：

- 学生作文里有大量 "I think..." 起句 → given 多放高级起句
- 学生作文里没有让步段 → given 多放让步信号词
- 学生作文里都是简单句 → given 多放复合句式

这种"基于学生样本的个性化 scaffold"是高级用法，需要老师额外提供样本。默认按学生水平的标准比例即可。
