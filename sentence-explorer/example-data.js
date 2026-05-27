// =============================================================
// 完整的 SENTENCES + PRACTICE_QUESTIONS 数据示例
//
// 注入模板时使用的两个顶层结构。Claude 在生成新句子时按此格式产出。
// 这里只展示 1 句（含 3 道练习题）作为最小可运行示例。
// 实际生成时通常 SENTENCES 数组里有 3-5 句。
// =============================================================

const EXAMPLE_SENTENCES = [
  {
    // ----- 顶层元信息 -----
    id: 0,                          // 数字 id，从 0 开始，连续。PRACTICE_QUESTIONS 的键要对得上
    label: "句 1 · 让步状语从句",     // 顶部 tab 显示的中文短名，建议格式："句 N · 主考结构"

    // ----- tokens：按句子顺序的短语级切分 -----
    // 每个 token 是一个短语整体（不要词级拆分）
    // 纯空格用 { text: " " } 单独成 token，保证渲染时词间有间距
    // 句末标点 { text: "." } 单独成 token
    tokens: [
      // 让步连词
      {
        text: "Although",
        type: "conj",                              // 7 类之一：subject / verb / object / clause / modifier / prep / conj
        stage: 2,                                  // 1 主干 / 2 修饰层 / 3 完整句
        role: "从属连词 Subordinating Conj.",       // 双语角色名（悬停时显示）
        en: "Although",                            // 通常等同 text，可以省略
        zh: "尽管 / 虽然",                          // 精准中文
        tip: "让步连词，引导状语从句，预告主句内容将与从句相反。"   // 1-2 句教学点
      },
      { text: " " },

      // 让步状语从句（整段一个 token，type=clause）
      {
        text: "the government had invested billions of dollars in renewable energy infrastructure",
        type: "clause",
        stage: 2,
        role: "让步状语从句 Concessive Clause",
        en: "the government had invested billions...",   // 长 token 可缩写
        zh: "政府已投资了数十亿美元用于可再生能源基础设施",
        tip: "让步从句整体作状语，过去完成时 had invested 强调投资先于主句事件发生。"
      },
      { text: ", " },

      // 主句开始 —— 主语
      {
        text: "the transition to clean energy",
        type: "subject",
        stage: 1,                                  // 主语属于主干
        role: "主语 Subject",
        en: "the transition to clean energy",
        zh: "向清洁能源的转变",
        tip: "主句主语，\"to clean energy\" 介词短语后置修饰 transition，说明转变的方向。"
      },
      { text: " " },

      // 系动词（谓语）
      {
        text: "remained",
        type: "verb",
        stage: 1,
        role: "系动词 Linking Verb",
        en: "remained",
        zh: "仍然是",
        tip: "系动词，表示状态的持续，后接形容词表语。替换成 was 句子仍成立。"
      },
      { text: " " },

      // 表语 —— 注意：归 modifier 类（兜底）
      {
        text: "painfully slow",
        type: "modifier",
        stage: 1,
        role: "表语 Predicative Adj.",
        en: "painfully slow",
        zh: "痛苦地缓慢",
        tip: "表语，painfully 副词带强烈情感色彩。主干：the transition remained painfully slow。"
      },
      { text: " " },

      // 原因介词（不是连词）
      {
        text: "due to",
        type: "conj",
        stage: 3,
        role: "原因介词 Reason Prep.",
        en: "due to",
        zh: "由于 / 因为",
        tip: "\"due to\" = because of，后接名词，不接从句。学术写作高频。"
      },
      { text: " " },

      // 原因状语（介词短语）
      {
        text: "political resistance and entrenched fossil fuel interests",
        type: "prep",
        stage: 3,
        role: "原因状语 Reason Phrase",
        en: "political resistance and entrenched fossil fuel interests",
        zh: "政治阻力以及根深蒂固的化石燃料利益集团",
        tip: "两个并列名词短语，entrenched（根深蒂固的）是高级形容词。"
      },
      { text: "." },
    ],

    // ----- 整句翻译（中文，意译，符合中文表达） -----
    translation: "尽管政府在可再生能源基础设施上投入了数十亿美元，向清洁能源的转变仍然痛苦地缓慢，原因在于政治阻力以及根深蒂固的化石燃料利益集团。",

    // ----- 结构骨架公式（用 [ ] 包关键块，换行表层级） -----
    formula:
      "[ 让步从句 Although... ] , [ 主语 ] + remained + [ 表语 ]\n" +
      "  原因: due to [ 名词1 and 名词2 ]",

    // ----- 三阶段说明卡片 -----
    stages: [
      { badge: "s1", label: "阶段 1 · 主干",   desc: "<strong>主句骨架</strong>：the transition to clean energy / remained / painfully slow。" },
      { badge: "s2", label: "阶段 2 · 让步从句", desc: "展开 <strong>Although 让步从句</strong>：尽管投了很多钱，主句结果却令人意外。" },
      { badge: "s3", label: "阶段 3 · 完整句",   desc: "加入<strong>原因状语</strong>：due to political resistance... — 解释\"为什么慢\"。" },
    ]
  }
];

// =============================================================
// PRACTICE_QUESTIONS：键 = sentence id（数字），值 = 题目数组
// 每句配 2-3 道题，target 优先选 stage 2/3 的难点 token
// =============================================================
const EXAMPLE_PRACTICE_QUESTIONS = {
  0: [
    // ----- 题 1：考让步状语从句（target=clause） -----
    {
      targetType: "clause",
      qZh: "让步状语从句",
      qEn: "Concessive Clause",

      // 学生选对时显示的内容
      correct: {
        // why：解释为什么是这个 type，HTML 加粗关键短语，引用原文
        why: "<strong>\"Although the government had invested...\"</strong> 是让步状语从句，由连词 although 引导，说明一个已知事实，但主句结果却与预期相反。<br><br>这是英语中非常重要的逻辑关系：<em>虽然 A（让步），但 B（实际结果）</em>。Although 从句永远是\"打铺垫\"的部分，主句才是说话人真正要表达的意思。",

        // insight：元认知层的可迁移识别模式
        insight: "<strong>Although / Even though / Despite the fact that</strong> — 看到这些词，立刻预测：主句内容会让你意外，会和从句描述的\"好条件\"形成反差。这是英语逻辑的重要结构。"
      },

      // 学生选错时按错选 type 给针对性诊断
      // 只列**实际可能选错**的几种（通常 3-4 种），不需要列全部
      confusions: {
        subject:  "你选了主语。主语是逗号后面的 \"the transition to clean energy\"。逗号之前的 although 从句是状语，不是主语；它为主句提供背景，而不是执行动作的主体。",
        verb:     "你选了谓语动词。谓语是 \"remained\"，是主句的核心动词。although 从句是整个状语从句，不是单个谓语动词。",
        modifier: "你的感觉对了——although 从句确实起到修饰/限定的作用！但它是<strong>状语从句</strong>（adverbial clause），专门表示让步关系，比一般修饰语更有逻辑层次。"
        // 没列 conj/prep/object：在这道题里学生极少选这几种
      }
    },

    // ----- 题 2：考系动词（target=verb） -----
    {
      targetType: "verb",
      qZh: "系动词（谓语）",
      qEn: "Linking Verb",
      correct: {
        why: "<strong>\"remained\"</strong> 是系动词，表示状态的持续，相当于\"仍然是\"。系动词后接形容词（表语），不接宾语。<br><br>常见系动词：be, remain, stay, become, seem, appear, feel, taste, sound... 判断方法：把它替换成 \"is/was\"，句子是否仍然成立？如果是，它就是系动词。",
        insight: "<strong>系动词 vs 行为动词</strong>：remain/stay/seem/appear 后面接形容词 → 系动词。如果后面接名词作宾语 → 行为动词。\"The situation remained unclear\" = 系动词；\"She remained in the room\" = 行为动词。"
      },
      confusions: {
        modifier: "你选了表语。\"painfully slow\" 是表语，描述主语状态。但谓语是 \"remained\"——正是这个系动词把主语和表语连接起来了。",
        clause:   "你选了从句。从句有自己的主谓结构，需要连接词引导。这里 \"remained\" 是一个单独的系动词，是主句的谓语核心。",
        subject:  "你选了主语。主语是 \"the transition to clean energy\"，谓语才是紧跟主语的动词——\"remained\"，表示主语处于某种状态。"
      }
    },

    // ----- 题 3：考原因状语（target=prep） -----
    {
      targetType: "prep",
      qZh: "原因状语（due to）",
      qEn: "Reason Adverbial",
      correct: {
        why: "<strong>\"due to political resistance and entrenched fossil fuel interests\"</strong> 是由 \"due to\" 引导的原因状语短语，相当于 because of。<br><br>结构：due to + 名词短语。内部是两个并列名词短语，用 and 连接：political resistance（政治阻力）+ entrenched fossil fuel interests（根深蒂固的化石燃料利益集团）。",
        insight: "学术写作中 <strong>due to / owing to / as a result of / because of</strong> 是四个表达原因的介词/介词短语。due to 和 owing to 后接名词；because of 后接名词；because 后接从句（有主谓）。注意区分！"
      },
      confusions: {
        modifier: "方向正确！这确实是修饰主句的成分。更精确地说，它是<strong>原因状语短语</strong>，由 due to 引导。记住 due to = because of + 名词。",
        clause:   "你选了从句。从句需要有自己的主谓结构。而 \"due to ...\" 后面只接名词短语，没有动词，所以是介词短语，不是从句。",
        conj:     "你注意到了 due to 是连接性词语，这很敏锐！但 due to 是介词短语（二词介词），不是连词。连词（like although, because, and）连接从句或词语；介词连接名词。"
      }
    }
  ]
};

// =============================================================
// 注入时：
//   const SENTENCES = [...]              <- 替换 /* INJECT_SENTENCES */
//   const PRACTICE_QUESTIONS = {...}     <- 替换 /* INJECT_PRACTICE_QUESTIONS */
//
// 多句时 SENTENCES 是 [s0, s1, s2, ...]，PRACTICE_QUESTIONS 是 { 0: [...], 1: [...], 2: [...] }
// =============================================================
