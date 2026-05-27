// =============================================================
// 完整的 PARAGRAPHS + SL_KEY 数据示例
//
// 注入模板时使用的两个数组。Claude 在生成新篇章标注时按此格式产出。
// 这里展示 6 段文章（互联网对教育影响），含 7 条 SL_KEY 关键句标注。
// =============================================================

// ----------------------------------------------------------
// PARAGRAPHS 数组：每段一个对象
// ----------------------------------------------------------
const EXAMPLE_PARAGRAPHS = [
  {
    id: 0,
    text: "The internet has fundamentally changed how people access information. Before its widespread adoption, individuals had to rely on libraries, encyclopedias, or experts to find answers to their questions. Today, billions of people can retrieve information on virtually any topic within seconds, simply by typing a query into a search engine.",
    refPL: 'p-intro',                   // 段落级参考答案（5 选 1）
    refChunk: '互联网改变信息获取方式'    // 段侧标签的中文短描述（8-15 字）
  },
  {
    id: 1,
    text: "This democratization of knowledge carries profound implications for education. Traditional classroom models assumed that teachers were the primary gatekeepers of information. Students had limited access to knowledge outside of school hours, making the teacher's role central and largely irreplaceable.",
    refPL: 'p-claim',
    refChunk: '知识民主化冲击课堂模式'
  },
  {
    id: 2,
    text: "Consider a student in rural Kenya who wants to learn programming. In the 1990s, this aspiration would have been nearly impossible without access to specialized books or universities. Today, that same student can access free coding courses on platforms like Khan Academy, watch tutorials on YouTube, and practice on free online compilers—all from a smartphone.",
    refPL: 'p-develop',
    refChunk: '肯尼亚学生编程案例'
  },
  {
    id: 3,
    text: "However, unlimited access to information is not without its drawbacks. The sheer volume of available content makes it increasingly difficult to distinguish credible sources from misinformation. A study by Stanford researchers found that most students struggle to evaluate the reliability of online sources, often accepting unverified claims at face value.",
    refPL: 'p-complex',                 // 含 QUAL 信号 → 几乎一定是 P-反驳
    refChunk: '信息过载与虚假信息问题'
  },
  {
    id: 4,
    text: "Some educators argue that the solution lies not in restricting internet use but in teaching critical digital literacy alongside content knowledge. Rather than competing with the internet, schools should help students become skilled navigators of the information landscape.",
    refPL: 'p-develop',                 // 这里也可以归 p-claim — 看你强调的是"重新定位论点"还是"延伸支撑"
    refChunk: '数字素养是解决方案'
  },
  {
    id: 5,
    text: "In conclusion, the internet's impact on education is neither wholly positive nor negative. Its value depends entirely on whether learners develop the skills to use it wisely. The goal, then, is not to gatekeep information but to cultivate the judgment required to benefit from its abundance.",
    refPL: 'p-synth',                   // 文末段含 MINI 性质的总结 → P-收尾
    refChunk: '判断力决定互联网价值'
  },
];

// ----------------------------------------------------------
// SL_KEY 数组：每条是 [paraId, snippet, sl, reason]
//
// snippet 是学生在原文里框选时能"唯一匹配"到的片段（5-15 词）
// reason 优先用 "用了 X 信号词" 或 "对应 Y 修辞动作" 的句式
// 总量 5-12 条，覆盖关键修辞动作，不要逐句标全段
// ----------------------------------------------------------
const EXAMPLE_SL_KEY = [
  // 段 0 — 背景铺垫
  [0, 'before its widespread adoption', 'bg', '用了历史对比手法，交代互联网普及之前的背景'],

  // 段 1 — 核心论点（全文级别）
  [1, 'democratization of knowledge carries profound implications', 'claim', '宽泛断言，直接表明作者的论点立场'],

  // 段 2 — 论据（具体案例）
  [2, 'student in rural Kenya', 'ev', '真实世界的具体案例，用来支撑上段的论点'],

  // 段 3 — 限定转折 + 论据
  [3, 'unlimited access to information is not without its drawbacks', 'qual', '用了 "not without"——典型的限定转折信号词'],
  [3, 'Stanford researchers found', 'ev', '引用具名研究，为上方的限定论述提供数据支撑'],

  // 段 4 — 重新定位的论点
  [4, 'solution lies not in restricting', 'claim', '重新定位论点——文章的第二个核心主张'],

  // 段 5 — 综合收尾
  [5, "internet's impact on education is neither wholly positive nor negative", 'mini', '综合性信号——"neither…nor" 结构标志论证收尾'],
];

// =============================================================
// 注入时：
//   const PARAGRAPHS = [...]   <- 替换 /* INJECT_PARAGRAPHS */
//   const SL_KEY = [...]       <- 替换 /* INJECT_SL_KEY */
//
// 不要替换 SL / PL / REASON_CHIPS / LABEL_BOUNDS —— 这些是模板里
// 锁定的教学资产，对任何篇章都不变。
// =============================================================
