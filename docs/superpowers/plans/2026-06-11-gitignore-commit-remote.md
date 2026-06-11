# .gitignore, Commit, and Remote Setup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extend `.gitignore` with build artifacts and IDE/OS files, commit all remaining untracked docs, rename the local branch to `main`, and push to the empty GitHub repo at `https://github.com/lutfihp/concept-clinic.git`.

**Architecture:** Pure git and file operations — no code changes. Tasks are sequential: gitignore must be committed before committing other files, branch rename must happen before adding the remote and pushing.

**Tech Stack:** Git, PowerShell / Bash

---

### Task 1: Extend .gitignore

**Files:**
- Modify: `.gitignore`

- [ ] **Step 1: Append new entries to `.gitignore`**

  Open `.gitignore` and append the following block at the end (after the existing `# typescript` section):

  ```
  # handoffs (design working files)
  handoffs/

  # Next.js SWC compiler cache
  .swc/

  # IDE
  .vscode/
  .idea/

  # OS
  Thumbs.db
  desktop.ini

  # Editor swap files
  *.swp
  *.swo
  ```

- [ ] **Step 2: Verify `handoffs/` is now ignored**

  ```bash
  git status
  ```

  Expected: `handoffs/` does NOT appear in the untracked files list. The two doc files under `docs/` should still appear.

- [ ] **Step 3: Verify `.swc/` is ignored**

  ```bash
  git check-ignore -v .swc
  ```

  Expected output: `.gitignore:XX:.swc/	.swc`

- [ ] **Step 4: Commit**

  ```bash
  git add .gitignore
  git commit -m "chore: extend gitignore with handoffs, swc, ide, and os files"
  ```

---

### Task 2: Commit remaining untracked docs

**Files:**
- Stage: `docs/superpowers/plans/2026-06-10-noire-clinic-nextjs-rebuild.md`
- Stage: `docs/superpowers/specs/2026-06-10-noire-clinic-nextjs-rebuild-design.md`

- [ ] **Step 1: Verify these are the only untracked files**

  ```bash
  git status
  ```

  Expected: only the two files above appear as untracked. Nothing else.

- [ ] **Step 2: Stage and commit**

  ```bash
  git add docs/superpowers/plans/2026-06-10-noire-clinic-nextjs-rebuild.md
  git add docs/superpowers/specs/2026-06-10-noire-clinic-nextjs-rebuild-design.md
  git commit -m "docs: add initial noire clinic rebuild plan and spec"
  ```

- [ ] **Step 3: Verify working tree is clean**

  ```bash
  git status
  ```

  Expected: `nothing to commit, working tree clean`

---

### Task 3: Rename branch master → main

**Files:** none (git ref operation)

- [ ] **Step 1: Rename the local branch**

  ```bash
  git branch -m master main
  ```

- [ ] **Step 2: Verify**

  ```bash
  git branch
  ```

  Expected: `* main` (no `master` entry)

---

### Task 4: Add GitHub remote and push

**Files:** none (git config operation)

- [ ] **Step 1: Add the remote**

  ```bash
  git remote add origin https://github.com/lutfihp/concept-clinic.git
  ```

- [ ] **Step 2: Verify remote is registered**

  ```bash
  git remote -v
  ```

  Expected:
  ```
  origin  https://github.com/lutfihp/concept-clinic.git (fetch)
  origin  https://github.com/lutfihp/concept-clinic.git (push)
  ```

- [ ] **Step 3: Push main to origin**

  ```bash
  git push -u origin main
  ```

  Expected: all commits upload, tracking set to `origin/main`. GitHub will confirm the branch is created.

- [ ] **Step 4: Verify remote tracking**

  ```bash
  git branch -vv
  ```

  Expected: `* main  <hash> [origin/main] <last commit message>`
