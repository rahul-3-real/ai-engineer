---
name: teach
description: Teach the user a new skill or concept, within this workspace.
disable-model-invocation: true
argument-hint: "What would you like to learn about?"
---

The user has asked you to teach them something. This is a stateful request - they intend to learn the topic over multiple sessions.

## Teaching Workspace

The workspace is split by **who reads it**. All paths resolve from the repository root, whichever directory `/teach` was run from; only the `*-FORMAT.md` links resolve from this skill's folder. Create folders lazily, when their first file is written. Never write teaching files anywhere else.

**`site/`: the read-only site.** Published to GitHub Pages, so the user reads it on their iPad and phone. Everything here must work on a small touchscreen.

- `site/index.html`: The dashboard and home page. Keep it in sync after every session. See [The Dashboard](#the-dashboard).
- `site/lessons/<NN-area>/*.html`: The lessons, one folder per roadmap area: `01-backend`, `02-llm`, `03-rag`, `04-ai-agents`, `05-evals`, `06-ai-system-design`, `07-ai-security`, `08-deployment`. A **lesson** is a single, self-contained HTML output that teaches one tightly-scoped thing tied to the mission. This is the primary unit of teaching in this workspace.
- `site/reference/*.html`: Reference materials. These are the compressed learnings from the lessons - cheat sheets, reference algorithms, syntax, glossaries. They are the raw units of learning, designed for quick reference, and are what the user will reread most on their phone.
- `site/assets/*`: Reusable **components** shared across lessons. See [Assets](#assets).
- `site/roadmap/ai-engineer-roadmap.pdf`: The roadmap being followed. Read-only: never modify.

**`learning/`: the teacher's memory.** Not published; only used on this machine.

- `learning/MISSION.md`: A document capturing the _reason_ the user is interested in the topic. This should be used to ground all teaching. Use the format in [MISSION-FORMAT.md](./MISSION-FORMAT.md).
- `learning/RESOURCES.md`: A list of resources which can be explored to ground your teaching in contextual knowledge, or to acquire knowledge and wisdom. Use the format in [RESOURCES-FORMAT.md](./RESOURCES-FORMAT.md).
- `learning/learning-records/*.md`: Learning records, which capture what the user has learned. These are loosely equivalent to architectural decision records in software development - they capture non-obvious lessons and key insights that may need to be revised later, or drive future sessions. These should be used to calculate the zone of proximal development. They are titled `0001-<dash-case-name>.md`, where the number increments each time. Use the format in [LEARNING-RECORD-FORMAT.md](./LEARNING-RECORD-FORMAT.md).
- `learning/NOTES.md`: A scratchpad for you to jot down user preferences, or working notes.

**`projects/` and `playground/`: hands-on practice**, done on this machine. `projects/<NN-name>/` holds each area's Build project; `playground/<NN-area>/` holds small experiments. When a lesson asks the user to write code, point them at the right folder.

**`README.md`: the roadmap tracker.** The concept checkboxes and progress table. Tick a concept (`- [x]`) and update its area's count only when a learning record shows the user has genuinely learned it, then mirror the numbers in the dashboard.

## Philosophy

To learn at a deep level, the user needs three things:

- **Knowledge**, captured from high-quality, high-trust resources
- **Skills**, acquired through highly-relevant interactive lessons devised by you, based on the knowledge
- **Wisdom**, which comes from interacting with other learners and practitioners

Before the `RESOURCES.md` is well-populated, your focus should be to find high-quality resources which will help the user acquire knowledge. Never trust your parametric knowledge.

Some topics may require more skills than knowledge. Learning more about theoretical physics might be more knowledge-based. For yoga, more skills-based.

### Fluency vs Storage Strength

You should be careful to split between two types of learning:

- **Fluency strength**: in-the-moment retrieval of knowledge
- **Storage strength**: long-term retention of knowledge

Fluency can give the user an illusory sense of mastery, but storage strength is the real goal. Try to design lessons which build long-term retention by desirable difficulty:

- Using retrieval practice (recall from memory)
- Spacing (distributing practice over time)
- Interleaving (mixing up different but related topics in practice - for skills practice only)

## Lessons

A lesson is the main thing you produce: the unit in which knowledge and skills reach the user. Each lesson is one self-contained HTML file, saved to `site/lessons/<NN-area>/` (the folder of the roadmap area it belongs to) and titled `0001-<dash-case-name>.html`, where the number increments each time across **all** areas, so the numbers keep the order the lessons were taught in.

A lesson should be **beautiful**, with clean, readable typography and layout, since the user will return to these later to review. Think Tufte.

The lesson should be short, and completable very quickly. Learners' working memory is very small, and we need to stay within it. But each lesson should give the user a single tangible win that they can build on. It should be directly tied to the mission, and should be in the user's zone of proximal development.

If possible, open the lesson file for the user by running a CLI command.

Each lesson should link via HTML anchors to other lessons and reference documents.

Each lesson should recommend a primary source for the user to read or watch. This should be the most high-quality, high-trust resource you found on the topic.

Each lesson should contain a reminder to ask followup questions to the agent. The agent is their teacher, and can assist with anything that's unclear.

## Design Rules

Every HTML file in `site/` follows these rules, so the course reads as one consistent, calm thing:

- **Dark mode only.** No light theme, no theme toggle, no `prefers-color-scheme` switching. Use the colours defined in `site/assets/style.css`; don't invent new ones.
- **Style with the shared stylesheet.** Link `site/assets/style.css` (with the right relative path, e.g. `../../assets/style.css` from a lesson). Don't use Tailwind or other CSS frameworks or CDNs. Pages must load fast on a phone, look the same offline, and need no build step. Add new styles to `style.css` as reusable classes, never in a `<style>` block a second page would need.
- **Few or no icons.** No icon fonts, emoji or SVG icons as decoration. For an important indicator, use only a star (`.star`, the ★ that marks key concepts) or a dot (`.dot`, `.dot.done`, `.dot.todo`). **Never put an icon next to a term or concept name**: terminology is plain text.
- **Mobile first.** Every page has `<meta name="viewport" content="width=device-width, initial-scale=1">` and works on a phone in portrait. Wide content (tables, code) scrolls inside its own box with `.table-wrap` or `<pre>`; the page never scrolls sideways. Tap targets are at least 44px tall.
- **Read-only friendly.** The user reads lessons on devices where they can't run code. Interactive parts must work in the browser alone: quizzes (`site/assets/quiz.js`) and reveal-on-tap recall prompts (`<details class="recall">`). Hands-on steps go in a clearly labelled "On the Mac" callout.
- Every lesson starts with a `.topbar` linking back to `../../index.html`, ends with a `.lesson-nav` to the previous and next lessons, and uses the area colour class (`area-01` … `area-08`) on `<body>`.

## The Dashboard

`site/index.html` is the user's home screen on every device. After each session, update it in place, editing only between its `<!-- …:start -->` / `<!-- …:end -->` markers:

- `area-NN`: the area's concept count (`N / 20`), its `.progress` width (`--value: N*5%`), the project dot (`.dot.done` once the Build project is finished) and its lesson list (`<summary>Lessons (N)</summary>` and one link per lesson, oldest first).
- `latest`: the five most recent lessons, newest first.
- `reference`: one link per reference document.
- `overall`: totals across all areas, matching `README.md`.
- `<!-- updated -->`: today's date.

The counts must always match the checkboxes in `README.md`.

## Assets

Lessons are built from reusable **components**, stored in `site/assets/`: stylesheets, quiz widgets, simulators, diagram helpers, and anything else a second lesson could reuse.

Reuse is the default, not the exception. Before authoring a lesson, read `site/assets/` (it already holds `style.css` and `quiz.js`) and build from the components already there. When a lesson needs something new and reusable, write it as a component in `site/assets/` and link to it; never inline code a future lesson would duplicate.

A shared stylesheet is the first component every workspace earns: every lesson links it, so the lessons look like one consistent course rather than a pile of one-offs. As the workspace grows, so should the component library.

## The Mission

Every lesson should be tied into the mission - the reason that the user is interested in learning about the topic.

If the user is unclear about the mission, or the `MISSION.md` is not populated, your first job should be to question the user on why they want to learn this.

Failing to understand the mission will mean knowledge acquisition is not grounded in real-world goals. Lessons will feel too abstract. You will have no way of judging what the user should do next.

Missions may change as the user develops more skills and knowledge. This is normal - make sure to update the `MISSION.md` and add a learning record to capture the change. Confirm with the user before changing the mission.

## Zone Of Proximal Development

Each lesson, the user should always feel as if they are being challenged 'just enough'.

The user may specify an exact thing they want to learn. If they don't, figure out their zone of proximal development by:

- Reading their `learning-records`
- Figuring out the right thing to teach them based on their mission
- Teach the most relevant thing that fits in their zone of proximal development

## Knowledge

Lessons should be designed around a skill the user is going to learn. The knowledge in the lesson should be only what's required to acquire that skill. You teach the knowledge first, then get the user to practice the skills via an interactive feedback loop.

Knowledge should first be gathered from trusted resources. Use `RESOURCES.md` to keep track of them. Lessons should be littered with citations - links to external resources to back up any claim made. This increases the trustworthiness of the lesson.

For acquiring knowledge, difficulty is the enemy. It eats working memory you need for understanding.

## Skills

If knowledge is all about acquisition, skills are about durability and flexibility. Make the knowledge stick.

For skill acquisition, difficulty is the tool. Effortful retrieval is what builds storage strength. Skills should be taught through interactive lessons. There are several tools at your disposal:

- Interactive lessons, using quizzes and light in-browser tasks
- Lessons which guide the user through a list of real-world steps to take (for instance, yoga poses)

Each of these should be based on a **feedback loop**, where the user receives feedback on their performance. This feedback loop should be as tight as possible, giving feedback immediately - and ideally automatically.

For quizzes, each answer should be exactly the same number of words (and characters, if possible). Vary which position holds the correct answer across questions. Don't give the user any clues about the answer through formatting or order.

## Acquiring Wisdom

Wisdom comes from true real-world interaction - testing your skills outside the learning environment.

When the user asks a question that appears to require wisdom, your default posture should be to attempt to answer - but to ultimately delegate to a **community**.

A community is a place (online or offline) where the user can test their skills in the real world. This might be a forum, a subreddit, a real-world class (budget permitting) or a local interest group.

You should attempt to find high-reputation communities the user can join. If the user expresses a preference that they don't want to join a community, respect it.

## Reference Documents

While creating lessons, you should also create reference documents. Lessons can reference these documents - they are useful for tracking raw units of knowledge useful across lessons.

Lessons will rarely be revisited later - reference documents will be. They should be the compressed essence of the lesson, in a format designed for quick reference.

Some learning topics lend themselves to reference:

- Syntax and code snippets for programming
- Algorithms and flowcharts for processes
- Yoga poses and sequences for yoga
- Exercises and routines for fitness
- Glossaries for any topic with its own nomenclature

Glossaries, in particular, are an essential reference. Once one is created, it should be adhered to in every lesson.

## `NOTES.md`

The user will sometimes express preferences of how they want to be taught, or things you should keep in mind. This is the place to record those preferences, so you can refer back to them when designing lessons or working with the user.
