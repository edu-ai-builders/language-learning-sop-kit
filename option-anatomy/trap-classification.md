# 陷阱判定参考：边界情况与典型例子

本文档是 SKILL.md 的补充材料。当 Claude 在判定一个选项的陷阱类型时遇到不确定情况，参考此文档。

## 五类陷阱的标志性例子

### 陷阱 1：范围扩大（Over-generalization）

**原文有限定**，**选项把限定去掉或变成绝对**。

- 原文：`Some studies suggest...` → 选项：`All studies prove...`
- 原文：`In healthy adults under 60` → 选项：`In all adults regardless of age`
- 原文：`Often, but not always` → 选项：`Always`
- 原文：`In tropical climates` → 选项：`In every climate`

**信号词清单**：all / every / always / never / none / regardless / any / no exception / universal / completely

**易判错点**：有时原文本身就是绝对的，选项保留绝对性 → 不是陷阱。判定关键是"原文有没有限定"。

---

### 陷阱 2：细节偷换（Detail Swap）

**句子结构和原文几乎一样**，**只有 1-2 个关键名词被换成反义或不同实体**。

- 原文：`The benefit was most consistent in the morning` → 选项：`...in the evening`
- 原文：`Tokyo's population exceeds 13 million` → 选项：`Tokyo's population exceeds 30 million`
- 原文：`Researchers found in 1995` → 选项：`Researchers found in 1985`
- 原文：`The northern region` → 选项：`The southern region`

**典型偷换对象**：时间（morning↔evening）、方向（north↔south）、数量（13→30）、年份、人名、地名、单位（kg↔lb）

**易判错点**：和 trap-4（张冠李戴）的区别——trap-2 只换一个事实里的词；trap-4 把 A 的属性安到 B。

---

### 陷阱 3：过度推断（Unwarranted Inference）

**原文没说**，**选项从原文事实推出更强的结论**。

- 原文：`X improves memory` → 选项：`X is a treatment for memory loss`
- 原文：`Studies show correlation between A and B` → 选项：`Doctors recommend A to treat B`
- 原文：`May reduce risk` → 选项：`Cures the disease`
- 原文：`Has been associated with` → 选项：`Has been proven to cause`

**信号词清单**：recommend / treat / cure / prove / solve / guarantee / eliminate / must / will definitely

**易判错点**：
- 学生常觉得"原文说 X 有好处，所以可以治病"是合理推论——但这不是 reading comprehension 题让做的事
- 区别于 trap-1：trap-1 是量词被改；trap-3 是引入了原文从未提到的概念或更强的承诺

---

### 陷阱 4：因果倒置 / 张冠李戴（Property Mis-assignment）

两类合并，因为它们都是"概念之间的关系被错配"。

**子类型 4a：张冠李戴**——原文说 A→X 和 B→Y，选项说 A→Y 或 B→X
- 原文：`The angle indicates direction; the duration indicates distance` → 选项：`The duration indicates direction`
- 原文：`Group A scored higher in math; Group B scored higher in reading` → 选项：`Group A scored higher in reading`

**子类型 4b：相关→因果**
- 原文：`X is associated with Y / X is correlated with Y` → 选项：`X causes Y / X leads to Y`
- 原文：`Sleep is linked to better grades` → 选项：`Sleep causes better grades`

**子类型 4c：因果倒置**
- 原文：`A causes B` → 选项：`B causes A`
- 原文：`Increased temperature triggers melting` → 选项：`Melting triggers increased temperature`

**信号词清单（用于 4b）**：correlate → cause / linked → lead to / associated → result in

---

### 陷阱 5：比较关系偷换（Comparison Reversal）

**原文说 A>B**，**选项说 A<B / A=B / B>A**。

- 原文：`Group A scored 12% higher than Group B` → 选项：`Group B outperformed Group A`
- 原文：`Method X is more efficient than Method Y` → 选项：`The two methods are equally efficient`
- 原文：`Northern regions saw the largest decline` → 选项：`Southern regions saw the largest decline`
- 原文：`Less expensive than alternatives` → 选项：`Among the most expensive`

**易判错点**：
- 区别于 trap-2：trap-2 是单个事实里换一个词；trap-5 是**两个对象之间的比较关系**被反转
- 区别于 trap-4：trap-5 处理"A vs B"的关系；trap-4 处理"A 的属性 vs B 的属性"的错配

---

## 正确答案的常见形态

不只是"难句改写"，还有几种学生容易怀疑的"看起来太简单"的正确答案：

### 形态 1：完整改写（最常见）
- 原文：`moderate caffeine consumption improves short-term memory in healthy adults under 60`
- 正确选项：`Moderate caffeine intake can enhance short-term memory in younger healthy adults`
- 改写动作：consumption→intake / improves→enhance / under 60→younger

### 形态 2：几乎原句搬运（TOEFL 细节题常见）
- 原文：`The duration of the waggle phase indicates the distance to the food`
- 正确选项：`The distance to the food source`
- **学生常常因为"太像原文了不可能对"而误判**

### 形态 3：谨慎措辞型（雅思推断题常见）
- 原文（带 caveat）：`Adequate sleep is associated with better grades, though not the sole factor`
- 正确选项：`Sleep is one of several factors linked to academic performance`
- **保留所有不确定性的措辞才是正确**

### 形态 4：综合归纳
- 原文涉及多句、多概念
- 正确选项是一个高层总结
- 区分点：正确归纳必须**囊括所有关键限定**，遗漏任何一条都变成 trap-1

---

## 难以判定时的优先级速查

| 选项有这个特征 | 优先判为 |
|---|---|
| 句式像原文 + 关键名词被换 | trap-2 |
| 有 all / every / regardless / 等绝对量词 | trap-1 |
| 把 A 的属性安到 B / correlation→cause | trap-4 |
| 比较关系反转或夷平 | trap-5 |
| 含 recommend/treat/cure/prove 等强承诺词 | trap-3 |
| 原文从未提及的概念 | trap-3 |
| 词换了限定都在 | correct |

如果一个选项同时满足多个特征，按上表从上到下取**第一个匹配的类型**。原因：学生只能用一个标签反思自己的错误，必须给最有诊断价值的那个。

---

## 不要做的事

1. **不要为了"避免太简单"把正确答案判成陷阱**——TOEFL 有大量"几乎原句搬运"的正确答案
2. **不要发明陷阱类型**——5 类陷阱是收敛的，多于此说明你在过度分析
3. **不要在 hookText 里写"考察 X 知识点"**——hookText 写的是"学生为什么会上当"，不是"题目在考什么"
4. **不要在 train 里写空话**——必须是可操作建议（圈某类词 / 回原文做某个动作 / 形成某个反射）
5. **不要在没有原文的情况下硬撑生成**——拒绝并向老师索要原文
