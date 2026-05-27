// =============================================================
// 完整的 question 对象示例
//
// 这是注入模板时使用的数据结构。Claude 在生成新题时按此格式产出。
// 注释说明了每个字段的含义和判断要点。
// =============================================================

const EXAMPLE_QUESTION = {
  // 题目唯一 ID（多题打包时确保不重复）
  id: 'q1',

  // 题目元信息（显示在题目顶部的小标签）
  // 通常 3 个元素：[考试类型, 题型, 难度]
  meta: ['IELTS Reading', '细节题', '难度 ★★★☆☆'],

  // 原文片段
  // 用数组分段，被选项对应到的部分给一个 segId（用于联动高亮）
  // segId 命名建议简洁有意义：'core' / 'timing' / 'caveat' / 'detail1'
  passage: [
    { text: 'Recent studies have shown that ', segId: null },
    {
      text: 'moderate caffeine consumption — defined as 200 to 400 milligrams per day — appears to improve short-term memory in healthy adults under 60',
      segId: 'core'  // 这段是选项 A 和 B 都会对应到的"核心结论"
    },
    { text: '. However, researchers caution that the effect diminishes significantly in older participants, and that higher doses may actually impair cognitive performance. ', segId: null },
    {
      text: 'The benefit was most consistent when caffeine was consumed in the morning',
      segId: 'timing'  // 这段是选项 C 会对应到的"时间相关"句
    },
    { text: ' rather than later in the day.', segId: null }
  ],

  // 题干
  stem: 'According to the passage, which of the following statements is true about caffeine and memory?',

  // 四个选项
  // 每个选项的 text 字段是分词数组：
  //   - { t: '词' } 表示普通文本
  //   - { t: '词', kw: 'twist-A' } 表示陷阱选项里被扭曲的关键词
  //   - { t: '词', kw: 'match-B' } 表示正确选项里的同义改写词
  options: [

    // ============= 选项 A：陷阱类型 1（范围扩大）=============
    {
      letter: 'A',
      text: [
        { t: 'Caffeine improves memory in ' },
        { t: 'all adults', kw: 'twist-A' },         // 被扭曲的关键词
        { t: ' ' },
        { t: 'regardless of age', kw: 'twist-A' },  // 同一选项内多个扭曲词都用同样的 kw
        { t: '.' }
      ],
      verdict: 'trap',         // 'trap' 或 'correct'
      trapType: 1,             // 1-5 对应五类陷阱；正确答案为 0
      passageLink: 'core',     // 联动高亮：选这个选项时原文哪一段亮起

      analysis: {
        source: {
          text: '原文限定人群是 healthy adults <strong>under 60</strong>，且明确说在老年人身上效果减弱。',
          quote: '"...improve short-term memory in healthy adults under 60."'
        },
        twist: {
          text: '把"60 岁以下健康成人"扩成 <strong>all adults regardless of age</strong>，限定词全删了。'
        },
        // chain：词级扭曲追踪。陷阱选项列"被偷换的词对"
        chain: [
          { from: 'healthy adults under 60', to: 'all adults' },
          { from: '(隐含限定)', to: 'regardless of age' }
        ],
        // hookText：出题者要抓学生哪个认知漏洞
        hookText: '<strong>对限定词不敏感</strong>。学生只看到 "caffeine improves memory" 就觉得对了，没注意 <code>all / regardless</code> 这种 absolute quantifier 把范围撑爆了。',
        // train：老师可以怎么训练学生
        train: '让学生养成"先圈量词和限定词"的习惯。<code>all / every / always / never / regardless</code> 几乎都是陷阱信号。'
      }
    },

    // ============= 选项 B：正确答案（同义改写）=============
    {
      letter: 'B',
      text: [
        { t: 'Moderate caffeine ' },
        { t: 'intake', kw: 'match-B' },       // 同义改写词
        { t: ' can ' },
        { t: 'enhance', kw: 'match-B' },
        { t: ' short-term memory in ' },
        { t: 'younger', kw: 'match-B' },
        { t: ' healthy adults.' }
      ],
      verdict: 'correct',
      trapType: 0,                  // 正确答案 trapType 为 0
      passageLink: 'core',

      analysis: {
        source: {
          text: '原文：moderate caffeine ... improve short-term memory in healthy adults <strong>under 60</strong>。',
          quote: '"moderate caffeine consumption ... appears to improve short-term memory in healthy adults under 60"'
        },
        twist: {
          // 对于正确答案，twist 字段说明"为什么是安全的改写"
          text: '选项只换词，<strong>意思和限定范围都保留</strong>。'
        },
        chain: [
          { from: 'consumption', to: 'intake' },
          { from: 'improve', to: 'enhance' },
          { from: 'under 60', to: 'younger' }
        ],
        hookText: '<strong>词换了，意思的范围没换</strong>。这是雅思阅读正确答案的典型特征。',
        train: '让学生学会识别"安全的同义改写"——名词、动词、形容词都可以换，<strong>但量词和限定词一旦被换就是陷阱</strong>。'
      }
    },

    // ============= 选项 C：陷阱类型 2（细节偷换）=============
    {
      letter: 'C',
      text: [
        { t: 'Drinking caffeine in the ' },
        { t: 'evening', kw: 'twist-C' },   // 时间词被反转
        { t: ' produces the strongest memory benefit.' }
      ],
      verdict: 'trap',
      trapType: 2,
      passageLink: 'timing',

      analysis: {
        source: {
          text: '原文清楚说效果在 <strong>morning</strong> 最一致。',
          quote: '"The benefit was most consistent when caffeine was consumed in the morning rather than later in the day."'
        },
        twist: {
          text: '把原文里的 <code>morning</code> 偷换成 <code>evening</code>，其他句式几乎不动。'
        },
        chain: [
          { from: 'morning', to: 'evening' }
        ],
        hookText: '<strong>只对句式敏感、对细节不敏感</strong>。学生看到 "caffeine ... strongest memory benefit" 觉得熟悉，因为句子结构和原文一样，就直接选了。',
        train: '当选项"和原文长得很像"时，反而要 <strong>逐词比对</strong> 时间、地点、人物、数量这类硬细节。雅思常用招数：把原文里的一个具体名词换成反义词。'
      }
    },

    // ============= 选项 D：陷阱类型 3（过度推断）=============
    {
      letter: 'D',
      text: [
        { t: 'Researchers ' },
        { t: 'recommend', kw: 'twist-D' },
        { t: ' caffeine as a ' },
        { t: 'treatment for memory loss', kw: 'twist-D' },
        { t: '.' }
      ],
      verdict: 'trap',
      trapType: 3,
      passageLink: 'core',

      analysis: {
        source: {
          text: '原文只说咖啡因"在某些条件下改善记忆"。<strong>从未出现 "treatment for memory loss" 或 "recommend"</strong>。'
        },
        twist: {
          text: '从"改善记忆"跳跃到"治疗记忆丧失"。这是逻辑跳跃：improve memory ≠ treat memory loss，普通人群 ≠ 病人。'
        },
        chain: [
          { from: 'improve memory', to: 'treatment for memory loss' },
          { from: '(无)', to: 'recommend' }
        ],
        hookText: '<strong>把"相关"误读成"因果"，把"轻度效应"夸大成"治疗"</strong>。学术阅读最经典的逻辑跳跃。',
        train: '凡是选项出现 <code>recommend / cure / treatment / solve / prove</code> 这类强承诺动词，<strong>大概率是陷阱</strong>——回原文找"原文真的说过这句话吗"。'
      }
    }
  ]
};

// =============================================================
// 数组结构：QUESTIONS = [q1, q2, q3, ...]
// 单题或多题都包成一个数组。多题时学生答完一题点"下一题"按钮。
// =============================================================
