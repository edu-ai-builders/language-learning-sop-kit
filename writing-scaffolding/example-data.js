// =============================================================
// 注入模板的数据结构示例
//
// skill-writing-skeleton 生成的 HTML 文件需要注入三块数据：
// 1. INJECT_BRAINSTORM_SEEDS - 种子论据
// 2. INJECT_SKELETONS - 骨架定义
// 3. INJECT_PROMPT_PRESETS - 题目预设（可选）
//
// 本文件展示完整的数据结构。注释说明每个字段的含义。
// =============================================================


// =============================================================
// 1. INJECT_BRAINSTORM_SEEDS
// =============================================================
// 一个对象，key 是题目字符串，value 是 {pro: [], con: []}
// 每个题目需要 4 正 + 4 反种子论据
// 每个论据 8-15 词，覆盖不同维度，难度匹配学生水平
// =============================================================

const EXAMPLE_BRAINSTORM_SEEDS = {
  'Should governments ban single-use plastics?': {
    pro: [
      'Reduces ocean and landfill pollution',                  // 环境维度
      'Forces innovation in sustainable materials',            // 经济/技术维度
      'Protects marine and wildlife ecosystems',               // 生态维度
      'Signals long-term environmental commitment'             // 价值/政治维度
    ],
    con: [
      'Affordable alternatives are not yet widely available',  // 经济现实
      'Disproportionately burdens low-income consumers',       // 社会公平
      'Hurts small businesses that rely on cheap packaging',   // 商业
      'Hard to enforce without strong infrastructure'          // 执行可行性
    ]
  }
  // 可以放多个题目，但通常单 HTML 文件聚焦一个题目即可
};


// =============================================================
// 2. INJECT_SKELETONS
// =============================================================
// 一个对象，key 是骨架标识符，value 是骨架定义
// 每个骨架包含：name, flow, buildSlots(args) 函数
//
// buildSlots(args) 接收学生选的论据数组，返回 slots 数组
// slot 结构：fn, mission, ideaInjected, ideaLabel, scaffoldText,
//           scaffoldTip, evalKey
// =============================================================

const EXAMPLE_SKELETONS = {

  // ----------------------------------------
  // 让步反驳型 - 正方立场
  // ----------------------------------------
  'concession-rebuttal': {
    name: '让步反驳型',
    flow: '立场 → 让步反方 → 反驳并立论 → 举例支撑 → 综合升华',

    buildSlots(args) {
      // 把学生的论据按 stance 分组
      const proArgs = args.filter(a => a.stance === 'pro');
      const conArgs = args.filter(a => a.stance === 'con');

      // 分配论据到对应 slot
      const mainPro = proArgs[0] || { text: '你的主要支持论据', stance: 'pro' };
      const concessionCon = conArgs[0] || { text: '反方一个论点', stance: 'con' };
      const supportingPro = proArgs.slice(1);

      return [
        // ============= Slot 1: Position =============
        {
          fn: 'Hook + Position',
          mission: '把议题"郑重化"，用 "While ... I believe ..." 句式表态。<strong>不要直接说 I agree</strong>。',

          // ideaInjected: 这个 slot 是否注入论据？null 表示不注入
          ideaInjected: null,
          ideaLabel: null,

          // scaffoldText: plus-one 英文起句脚手架
          // 使用两种标记：
          //   <span class="given">[文字]</span>  → 灰色下划线，系统给的语境
          //   <span class="blank">[文字]</span>  → 红色虚线，学生要填
          scaffoldText: 'The question of whether <span class="given">[把题目换成议题描述]</span> has long divided opinion. While some argue that <span class="given">[反方一句话]</span>, I believe that <span class="blank">[你的立场]</span>.',

          // scaffoldTip: 分两部分（给你的 / 你要做的）
          scaffoldTip: '<strong>给你的</strong>：让步式立场句式、过渡词。<strong>你要做的</strong>：把题目转写成议题描述、把反方一句话总结、说出你的立场。',

          // evalKey: 反馈检查时用的标识
          evalKey: 'position'
        },

        // ============= Slot 2: Concession =============
        {
          fn: 'Concession 让步',
          mission: '<strong>先承认</strong>反方有道理（用你脑暴出的反方论据），但<strong>限定它的适用范围</strong>。',

          // 自动注入第一个反方论据到这个 slot
          ideaInjected: concessionCon,
          ideaLabel: '你脑暴时选的反方论据（用作让步）',

          scaffoldText: 'It is true that <span class="given">[把反方论据扩展成英语句子]</span>. This concern is especially valid in <span class="blank">[一个狭窄的场景]</span>.',
          scaffoldTip: '<strong>给你的</strong>："It is true that..." 句式、"especially valid in..." 范围限定结构。<strong>你要做的</strong>：把反方论据用一个完整英语句子表达 + 想一个具体的狭窄场景。',
          evalKey: 'concession'
        },

        // ============= Slot 3: Rebuttal =============
        {
          fn: 'Rebuttal + Main Claim 反驳并立论',
          mission: '用 "However, this view rests on..." 指出对方的逻辑漏洞，然后<strong>用你的正方论据</strong>立论。',
          ideaInjected: mainPro,
          ideaLabel: '你脑暴时选的核心正方论据',
          scaffoldText: 'However, this view <span class="given">[overlooks / rests on / fails to consider]</span> <span class="blank">[对方的逻辑漏洞]</span>. In fact, <span class="given">[把你的正方论据扩展成完整论点]</span>.',
          scaffoldTip: '<strong>高分技巧</strong>：尝试 "not X but Y" 句式重新定义议题。',
          evalKey: 'rebuttal'
        },

        // ============= Slot 4: Evidence =============
        {
          fn: 'Evidence + Example 举例支撑',
          mission: '给一个<strong>具体案例</strong>支撑你的主张。结尾必须归纳回主张。',
          ideaInjected: supportingPro.length > 0 ? supportingPro[0] : mainPro,
          ideaLabel: supportingPro.length > 0 ? '你的另一个正方论据' : '回到你的核心论据',
          scaffoldText: 'Consider, for example, <span class="blank">[具体案例]</span>. <span class="blank">[案例的具体细节]</span>. This demonstrates that <span class="given">[把案例归纳回主张]</span>.',
          scaffoldTip: '<strong>你要做的</strong>：找一个真实案例 + 给出具体细节 + 把它归纳回 Step 3 的主张。',
          evalKey: 'evidence'
        },

        // ============= Slot 5: Synthesis =============
        {
          fn: 'Synthesis + Reaffirm 综合 + 升华',
          mission: '回到让步——但立场<strong>不退</strong>。综合两方之后，把议题升华到价值层面。',
          ideaInjected: null,
          ideaLabel: null,
          scaffoldText: 'In conclusion, while <span class="blank">[简短承认反方]</span>, <span class="blank">[重申你的立场]</span>. A society that <span class="given">[invests in / commits to]</span> <span class="blank">[关键动作]</span> ultimately invests in <span class="blank">[更深的价值]</span>.',
          scaffoldTip: '<strong>Band 8.5+ 标志</strong>：最后一句把议题提到价值层面。',
          evalKey: 'synthesis'
        }
      ];
    }
  },

  // ----------------------------------------
  // 双边平衡型
  // ----------------------------------------
  'both-sides': {
    name: '双边平衡型',
    flow: '引入 → 一方 → 另一方 → 你的判断 → 综合',

    buildSlots(args) {
      const proArgs = args.filter(a => a.stance === 'pro');
      const conArgs = args.filter(a => a.stance === 'con');
      const mainPro = proArgs[0] || { text: '正方一个论点', stance: 'pro' };
      const mainCon = conArgs[0] || { text: '反方一个论点', stance: 'con' };

      return [
        { fn: 'Introduction', mission: '...', ideaInjected: null, ideaLabel: null, scaffoldText: '...', scaffoldTip: '...', evalKey: 'intro' },
        { fn: 'Side A', mission: '...', ideaInjected: mainPro, ideaLabel: '你的正方论据', scaffoldText: '...', scaffoldTip: '...', evalKey: 'sideA' },
        { fn: 'Side B', mission: '...', ideaInjected: mainCon, ideaLabel: '你的反方论据', scaffoldText: '...', scaffoldTip: '...', evalKey: 'sideB' },
        { fn: 'Judgement', mission: '...', ideaInjected: null, ideaLabel: null, scaffoldText: '...', scaffoldTip: '...', evalKey: 'judgement' },
        { fn: 'Conclusion', mission: '...', ideaInjected: null, ideaLabel: null, scaffoldText: '...', scaffoldTip: '...', evalKey: 'conclude' }
      ];
    }
  },

  // ----------------------------------------
  // 单边强论型 - 正方立场
  // ----------------------------------------
  'one-sided': {
    name: '单边强论型',
    flow: '强立场 → 论据 1 → 论据 2 → 论据 3 → 重申',

    buildSlots(args) {
      const proArgs = args.filter(a => a.stance === 'pro');
      const a1 = proArgs[0] || { text: '论据 1', stance: 'pro' };
      const a2 = proArgs[1] || { text: '论据 2', stance: 'pro' };
      const a3 = proArgs[2] || { text: '论据 3', stance: 'pro' };

      return [
        { fn: 'Strong Position', /* ... */ ideaInjected: null, ideaLabel: null, /* ... */ evalKey: 'position' },
        { fn: 'Argument 1', /* ... */ ideaInjected: a1, ideaLabel: '你的第一个正方论据', /* ... */ evalKey: 'arg1' },
        { fn: 'Argument 2', /* ... */ ideaInjected: a2, ideaLabel: '你的第二个正方论据', /* ... */ evalKey: 'arg2' },
        { fn: 'Argument 3', /* ... */ ideaInjected: a3, ideaLabel: '你的第三个正方论据', /* ... */ evalKey: 'arg3' },
        { fn: 'Reaffirm', /* ... */ ideaInjected: null, ideaLabel: null, /* ... */ evalKey: 'reaffirm' }
      ];
    }
  }

  // 还可以加 'concession-rebuttal-con' (反方立场让步反驳)
  // 'one-sided-con' (反方立场单边强论) 等
};


// =============================================================
// 3. INJECT_PROMPT_PRESETS (可选)
// =============================================================
// HTML 字符串，每个预设题目是一个 button
// 通常只放 3-4 个，让学生有选择但不被淹没
//
// 如果是单题目生成（只有一道题），可以不注入或留空
// =============================================================

const EXAMPLE_PROMPT_PRESETS = `
  <button class="prompt-pick" data-prompt="Should governments ban single-use plastics?">Should governments ban single-use plastics?</button>
  <button class="prompt-pick" data-prompt="Are social media platforms responsible for the mental health of teenagers?">Are social media platforms responsible for the mental health of teenagers?</button>
`;


// =============================================================
// 难度差异示例：基础 vs 高级
// =============================================================
// 同一个 slot（Concession），不同学生水平的 scaffold 差别：
//
// 基础水平（given 占 70%）：
//   "It is true that <span class='given'>[反方观点]</span>.
//    This is especially valid when <span class='given'>[条件]</span>
//    because <span class='blank'>[简短理由]</span>."
//
// 中级水平（given 占 50%，本文档默认水平）：
//   "It is true that <span class='given'>[把反方论据扩展]</span>.
//    This concern is valid in <span class='blank'>[狭窄场景]</span>."
//
// 高级水平（given 占 25%）：
//   "<span class='given'>[让步信号词，自选]</span>,
//    <span class='blank'>[把反方论据扩展并限定]</span>."
//
// 老师可以指定学生水平，skill 据此调整每个 slot 的 given:blank 比例
// =============================================================
