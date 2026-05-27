# Language Learning Studio · SOP Kit

> An open-source skill kit that turns TOEFL/IELTS tutors' raw teaching materials (reading passages, long sentences, MCQs, writing prompts) into interactive, pedagogy-grounded HTML practice tools — no coding required.
>
> 一套开源 Skill 工具集，帮助托福雅思独立老师 / 留学工作室把原始教学素材（阅读篇章、长难句、选择题、写作题）一键转化为有教学法支撑的可交互 HTML 练习工具，零代码门槛。

---

## What This Is

Independent English-prep tutors have great teaching material — IELTS reading passages they've annotated for years, long sentences they've learned to crack, MCQ question banks with notes on every trap. What they don't have is a way to turn those materials into interactive tools their students can actually use.

This kit closes that gap. Each skill is a Markdown specification that any LLM (Claude / GPT / Gemini) can read and execute. The teacher pastes their material in chat; the LLM produces a self-contained HTML file the teacher can email to students, host on their site, or use in class on a projector.

**The 4 skills are not generic templates.** Each operationalizes a specific cognitive-science principle into a tool with a fixed pedagogy:

| Skill | Pedagogical mechanism | What students do |
|---|---|---|
| [`sentence-explorer/`](./sentence-explorer/) | Stage-by-stage syntactic chunking — Cognitive Load Theory + i+1 | Watch a long sentence assemble in 3 stages (主干 → 修饰层 → 完整句), then identify each part's syntactic role with confusion-aware feedback |
| [`paragraph-labeler/`](./paragraph-labeler/) | Discourse-level rhetorical move annotation — Swales, active annotation | Annotate sentence-level rhetorical functions (BG / CLAIM / EV / QUAL / MINI / DEF) on a real passage, then compare against the teacher's reference |
| [`option-anatomy/`](./option-anatomy/) | Test-wiseness & distractor analysis — Haladyna, metacognitive scaffolding | See each MCQ option's trap type (5-trap taxonomy), why they got hooked, and build a personal error-pattern dashboard across questions |
| [`writing-scaffolding/`](./writing-scaffolding/) | Plus-one scaffolding — Vygotsky ZPD + Pressley cognitive strategy instruction | Move through 5 stages — think → brainstorm → choose skeleton → write under plus-one scaffolds → structured feedback |

---

## How to Use a Skill

Each skill is a self-contained folder with this structure:

```
{skill-name}/
├── SKILL.md          # The workflow — read this first
├── template.html     # The interactive UI with /* INJECT_* */ markers
├── example-*.js      # A fully commented data example
└── *.md              # 1-2 reference files (taxonomies, boundary cases)
```

**To use a skill with Claude (or any LLM with file-reading capability):**

1. Open the skill's folder and copy/load `SKILL.md` into the LLM's context. (In Claude Code, point it at the folder; in claude.ai / ChatGPT, paste the contents into a project.)
2. Paste your teaching material into the chat: a long sentence, a reading passage, an MCQ with answer, or a writing prompt — depending on the skill.
3. The LLM follows the workflow in `SKILL.md`, generates the right data structure, injects it into `template.html`, and produces a final standalone HTML file.
4. Open the HTML in any browser. No server, no build step, no dependencies.

**To use this as an Anthropic Skill** (auto-loaded by Claude when relevant):

Each `SKILL.md` already includes the YAML frontmatter (`name`, `description` with trigger phrases) compatible with [Anthropic's Skill format](https://docs.anthropic.com/). Drop the folder into your `~/.claude/skills/` (or the project's `.claude/skills/`) and Claude will trigger it automatically when a teacher describes a relevant scenario.

---

## How They Compose

The 4 skills are designed as a **studio workflow**, not as isolated tools:

```
精读阶段 / Close-reading stage
  ├─ sentence-explorer    →  老师拿到真题难句,先做长句解析
  ├─ paragraph-labeler    →  把整篇阅读做成 discourse 训练
  └─ option-anatomy       →  把真题 MCQ 做成陷阱解剖

写作阶段 / Writing stage
  └─ writing-scaffolding  →  把同主题的写作题做成支架式训练
```

Typical use case: a tutor prepping a 6-week IELTS class generates one `paragraph-labeler` + a few `sentence-explorer` + 1-2 `option-anatomy` per reading topic, then a matching `writing-scaffolding` for the writing module. Same teaching philosophy across all artifacts, consistent visual brand, students build a stable mental model.

---

## Design Principles

**Pedagogy-first, not feature-first.** Every output is built around a published cognitive-science mechanism. The taxonomies (5 trap types, 6+5 label system, 7 syntactic roles, 3 skeleton types) are not configurable — they are the pedagogical asset. Letting teachers extend them would break the cross-topic mental model students need.

**Constraint-first inputs.** Each `SKILL.md` is explicit about what it requires and what it refuses. `option-anatomy` won't generate analysis without the original passage; `paragraph-labeler` won't process narrative fiction; `sentence-explorer` won't waste a tool slot on `She is happy.` These refusals are pedagogically motivated, documented in each skill's "边界与例外" section.

**Two visual tracks.**
- **深色学术风** (Libre Baskerville + JetBrains Mono on dark blue) — `sentence-explorer`, for 精读 / 句法
- **米黄手写风** (cream + Caveat + Space Mono on dot-grid) — `paragraph-labeler`, `option-anatomy`, `writing-scaffolding`, for 阅读 / 题型 / 写作

These signal tool category to students. Don't mix when extending.

**No black-box outputs.** Every interactive output exposes its pedagogical reasoning — students see which trap type they fell for, which signal word triggered which label, why a given option is correct. Teachers can audit every decision before handing the HTML to students.

**Chinese-primary content.** All `SKILL.md` workflows and student-facing UI are in 简体中文 — the kit's primary audience is Chinese-speaking English-prep tutors. The English content in templates is the *teaching material* (passages, sentences, options to be parsed); don't translate it.

---

## Repo Structure

```
language-learning-studio-sop-kit/
├── README.md                       # You are here
├── CLAUDE.md                       # Conventions for LLMs editing this kit
├── sentence-explorer/              # Skill 1 · 长句解析器
├── paragraph-labeler/              # Skill 2 · 段落标注器
├── option-anatomy/                 # Skill 3 · 选项解剖器
├── writing-scaffolding/            # Skill 4 · 写作骨架
└── _archive/                       # Earlier skill versions kept for reference
```

---

## Quick Start (3 minutes)

Try the kit without installing anything:

1. Clone this repo or download a single skill folder.
2. Open any `template.html` directly in your browser — each is a runnable demo with sample data.
3. Open the matching `SKILL.md` and `example-*.js` to see the data shape the LLM produces.
4. Paste `SKILL.md` content into Claude / ChatGPT, attach your own English material, and ask it to generate a new HTML.

---

## Who This Is For

- **Independent English-prep tutors** running TOEFL / IELTS / 海外留学英语 prep solo or in small studios
- **English-prep studios** looking for a consistent, brandable practice-tool ecosystem
- **Pedagogy researchers** studying how cognitive-science principles can be operationalized in language teaching
- **AI / education builders** looking for a reference implementation of skill-based, LLM-native educational tooling

If you teach K-12 ESL beginners (below B2), conversational classes, or non-English target languages, this kit won't be a good fit — the cognitive demands of the four skills assume B2+ proficiency and a structured test-prep frame.

---

## Contributing

This kit is opinionated by design. Pull requests are welcome for:

- Bug fixes in existing templates (rendering issues, accessibility, mobile layout)
- Additional reference `.md` files that document edge cases not yet covered
- Translations of `SKILL.md` workflows into other languages (the templates and taxonomies stay locked)
- New skill folders following the established 4-file pattern (`SKILL.md` + `template.html` + `example-*.js` + reference)

PRs that extend the locked taxonomies, mix visual styles across skills, or convert any skill's pedagogy into "configurable parameters" will be declined — those choices are pedagogical, not aesthetic.

See [`CLAUDE.md`](./CLAUDE.md) for the full convention list.

---

## License

MIT — see [`LICENSE`](./LICENSE) for details.

Use this kit freely in your classroom, your studio, your research, or as the foundation of a commercial product. Attribution is appreciated but not required.
