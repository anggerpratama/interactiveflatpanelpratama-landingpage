# Work Flow for AI Agent (General)

> Applies to **every** AI coding agent in this repo (Claude Code, Codex, OpenCode, ...).
> Project conventions → `AGENTS.md` (`CLAUDE.md` imports it). This file → how to run a task from Galaxy Click to `Landed`.

> ⚠️ **Always work from data. NEVER ASSUME WITHOUT DATA.**
> Every decision must trace to a source: Galaxy Click task, owner reply, code, or `docs/`.
> Forced to assume (ambiguous, conflicting, or missing info) → **confirm with the owner first** and wait.
> Owner material counts as data: `Assets/` (prices, datasheets, photos) and `references/` (keyword research). See `AGENTS.md` section 1 for what may be published.

---

## 1. Ground Rules

- **Task ID first.** Every task starts from a Galaxy Click task ID (`GC-...`) given by the owner. No ID → ask for it.
- **Galaxy Click access** via the provider's Galaxy Click MCP (see `AGENTS.md` section 0).
  Not available → stop and tell the owner. Never work without the task data.
- **Galaxy Click location.** Space `IFP - Interactive Flat Panel Pratama` → List `Landingpage` (list ID `0867ffd5-028e-4063-8993-39e4e6d5d761`).
- **What a task holds.** Title, status, priority, dates, description (Markdown), and a native checklist.
  There are no subtasks, comments, or attachments. Anything the owner says outside the description goes through chat.
- **Requirement sources.** Tasks named `[Notulensi] - <date>` are meeting notes, not work items.
  Read the relevant ones in Step 2 if the list has any. Never change their status or description.
- **No assumptions without data.** See the rule at the top.
- **Subagents allowed.**
- **No code before approval.** Owner approves the work plan first.
- **Owner owns testing.** Agent never sets `Landed` without the owner saying passed.
- **Exact status names.** Use the status names that exist in Galaxy Click (section 2). Status missing → ask, don't substitute.
- **Updates replace, not merge.** `update_task` replaces the whole `description` and the whole `tags` set. Re-send the existing value whenever you only mean to change a part.
  The space has no tags: leave `tags` empty. Never invent one.
- **To the point.** Bullets / tables / checklists. No narrative text — in Galaxy Click and in chat.

---

## 2. Status Flow

| Status                  | Set when                                                       |
| ----------------------- | -------------------------------------------------------------- |
| `TODO`                  | Default for new tasks. Agent never sets it on a work task      |
| `BUG`                   | BUG task created after a failed test. Stays until owner says passed |
| `In Review`             | Work plan written / revised                                    |
| `In Orbit`              | Owner approves the plan                                        |
| `Ready to Test` (RTT)   | All Task List items done                                       |
| `Landed`                | Owner says passed                                              |

```
task ID → fetch → review & search → clarify (loop) → work plan → In Review
  → owner: revise → plan Rev N (loop) | approved → In Orbit
  → execute + tick Task List → Ready to Test
  → owner test: failed → BUG task (status BUG) → fix loop | passed → Landed
              | adjustment → ambiguous? confirm → small: apply → retest
                                               → large: advise owner to create a new task
```

---

## 3. Steps

### Step 1 — Fetch task

- `get_task` by ID: title, status, priority, tags, description, checklist (with item IDs).
- Load the Galaxy Click tools first if they are deferred, and call `get_workspace` once to confirm lists and statuses.

### Step 2 — Review & search

- Read the spec fully, plus any `[Notulensi]` tasks that cover the same topic (`search_tasks`, `list` + `query`).
- Search the codebase + `docs/` for code matching the spec: pages, components, data in `src/data/site.ts`,
  styles and tokens to reuse.
- Check the owner's material the spec relies on (`Assets/`, `references/`) and the publishing rules in `AGENTS.md` section 1.
- Copy or SEO work: check the keyword map in `AGENTS.md` section 2 so two pages never target the same cluster.
- Map each spec point → files affected.

### Step 3 — Clarify

- Anything ambiguous (scope, field, rule, UI, spec vs existing code) → ask the owner as numbered questions.
- Don't fill gaps with guesses. Repeat until the path is clear.

### Step 4 — Work plan

- Write the plan into the **task description**, under the owner's spec, using the
  [Work Plan template](#4-work-plan-template). Never delete or rewrite the owner's spec.
- Put the Task List in the **native checklist** (`add_checklist_items`), not in the description.
- Set status → `In Review`. Tell the owner the plan is ready.

### Step 5 — Owner review

| Owner says | Agent does                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------- |
| revise     | Edit the **same** Work Plan section in place (`update_task`, owner's spec re-sent above it), header → `Rev N`. No new description/comment. Status stays `In Review`. Checklist items cannot be deleted: reword with `update_checklist_item`, add with `add_checklist_items`. A dropped item is reworded `Dropped: <old text>` and ticked. |
| approved   | Status → `In Orbit`. Go to Step 6.                                                          |

### Step 6 — Execute

- Work the Task List in Execution Strategy order. Follow `AGENTS.md` + `docs/*`.
- After each item / checkpoint → tick it with `update_checklist_item` (`checked: true`, item ID from `get_task`). Don't save all ticks for the end.
- Blocker, new ambiguity, or work outside the approved Task List → stop and ask.
- Run the code-level checks in `AGENTS.md` section 9.
  - `npm run build` must complete, and `npm run check` (astro check) must report 0 errors. `astro build` is **not** a type check.
  - Missing tool → run `npm install` first (`@astrojs/check` and `typescript` are devDependencies). Never skip a check because the tool is missing.
  - UI changes → run the Hallmark lint; fix every FAIL, fix or waive every REFLEX in the stamp at the top of `src/styles/global.css`.
  - Report the result in the hand-off (command + pass / error count). Never claim a check you did not run.
- All items ticked and all checks pass → status `Ready to Test`. Report to the owner.

### Step 7 — Owner test

Owner tests manually and replies `passed`, `failed`, or `adjustment`.

**On `failed`:**

1. Find the root cause (reproduce, read the code — no guessing).
2. Create a separate task in the same list (`create_task`), title `BUG: <short symptom>`, status `BUG`,
   description starting with `Parent: GC-...`, using the [Bug template](#5-bug-task-template).
   Fix items go in its checklist. The parent stays `Ready to Test`.
3. Wait. Owner reviews the bug and says continue → apply the fix, tick its checklist, report for retest.
4. Bug still fails → update the **same** BUG task (`Rev N`), back to 3.
   Different failure → new BUG task.
5. A BUG task stays `BUG` until the owner says it passed.

**On `adjustment`:**

1. Adjustment ambiguous (unclear what/where/how, or conflicts with the spec or approved plan) →
   ask numbered questions and wait. Don't classify or apply until clear.
2. Classify the adjustment:
   - **Small** — fits the current task scope (copy, a price, a style, an image swap, a section tweak).
     No new page, keyword cluster, dependency, or integration.
   - **Large** — anything else, or new scope outside the approved plan.
   - Not sure which → ask the owner.
3. **Small** → apply it, log it in the checklist (`add_checklist_items` → `Adjust: <what>`, then tick it), report for retest.
   Status stays `Ready to Test`.
4. **Large** → don't implement. Advise the owner to create a new task for it
   (proposed name + scope bullets). That task runs this full flow from Step 1.
   Parent stays `Ready to Test`.

**Owner replies:**

| Owner says   | Agent does                                                              |
| ------------ | ----------------------------------------------------------------------- |
| `bug passed` | BUG task → `Landed`. Parent stays `Ready to Test` for one retest.       |
| `all passed` | BUG task(s) + parent → `Landed`.                                        |
| `passed`     | Parent → `Landed`.                                                      |
| `failed`     | Back to "On `failed`".                                                  |
| `adjustment` | Go to "On `adjustment`".                                                |

---

## 4. Work Plan Template

Description (under the owner's spec):

```markdown
## Work Plan — Rev 1

**Summary**
- <what + why, 1–3 bullets>

**Execution Strategy**
- First: <...>
- Later: <...>

**Constraints**
- Do: <...>
- Don't: <...>

**Assumptions** (owner must confirm before go)
- <assumption> | None
```

Checklist (`add_checklist_items`, in execution order):

```
Create `path/to/file` — <what>
Edit `path/to/file` — <what>
Delete `path/to/file` — <why>
Other (dependency, asset copy, check run, ...) — <what>
```

---

## 5. Bug Task Template

Title: `BUG: <short symptom>`

Description:

```markdown
Parent: GC-...

## Bug — Rev 1

**Symptom**
- <what failed + steps to reproduce>

**Root Cause**
- `<file:line>` — <why>
```

Checklist: one item per fix (`<change>`).
