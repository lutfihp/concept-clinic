# Favicon Update Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the default Next.js favicon with the NOIRE brand favicon set from the handoffs folder and add the brand theme colour to the viewport metadata.

**Architecture:** Next.js App Router resolves favicons by filename from `src/app/` — no `<link>` tags needed. Three files are copied/renamed from `handoffs/` into `src/app/`, and a `viewport` export is added to `layout.tsx`.

**Tech Stack:** Next.js 16 App Router, TypeScript

---

### Task 1: Replace favicon.ico

**Files:**
- Modify: `src/app/favicon.ico` (overwrite with brand version)

- [ ] **Step 1: Copy the brand favicon.ico over the existing one**

  Run in PowerShell from the project root:
  ```powershell
  Copy-Item -Path "handoffs\favicon.ico" -Destination "src\app\favicon.ico" -Force
  ```

- [ ] **Step 2: Verify the file was replaced**

  ```powershell
  Get-Item "src\app\favicon.ico" | Select-Object Name, Length, LastWriteTime
  ```
  Expected: `favicon.ico` with a `LastWriteTime` of now (not the old Next.js default).

- [ ] **Step 3: Commit**

  ```powershell
  git add src/app/favicon.ico
  git commit -m "feat: replace default favicon with NOIRE brand favicon"
  ```

---

### Task 2: Add SVG icon

**Files:**
- Create: `src/app/icon.svg`

- [ ] **Step 1: Copy and rename favicon.svg → icon.svg**

  ```powershell
  Copy-Item -Path "handoffs\favicon.svg" -Destination "src\app\icon.svg"
  ```

- [ ] **Step 2: Verify the file exists and is not empty**

  ```powershell
  Get-Item "src\app\icon.svg" | Select-Object Name, Length
  ```
  Expected: `icon.svg` with `Length > 0`.

- [ ] **Step 3: Commit**

  ```powershell
  git add src/app/icon.svg
  git commit -m "feat: add NOIRE SVG icon for modern browsers"
  ```

---

### Task 3: Add Apple touch icon

**Files:**
- Create: `src/app/apple-icon.png`

- [ ] **Step 1: Copy and rename apple-touch-icon.png → apple-icon.png**

  ```powershell
  Copy-Item -Path "handoffs\apple-touch-icon.png" -Destination "src\app\apple-icon.png"
  ```

- [ ] **Step 2: Verify the file exists and is not empty**

  ```powershell
  Get-Item "src\app\apple-icon.png" | Select-Object Name, Length
  ```
  Expected: `apple-icon.png` with `Length > 0`.

- [ ] **Step 3: Commit**

  ```powershell
  git add src/app/apple-icon.png
  git commit -m "feat: add NOIRE Apple touch icon"
  ```

---

### Task 4: Add viewport themeColor to layout.tsx

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Add the `viewport` export**

  Open `src/app/layout.tsx`. After the existing `metadata` export, add:

  ```ts
  import type { Metadata, Viewport } from 'next'

  // ... existing imports ...

  export const viewport: Viewport = {
    themeColor: '#2B2330',
  }
  ```

  The full updated import line at the top becomes:
  ```ts
  import type { Metadata, Viewport } from 'next'
  ```

  And the viewport export (place it directly after the `metadata` export):
  ```ts
  export const viewport: Viewport = {
    themeColor: '#2B2330',
  }
  ```

- [ ] **Step 2: Run TypeScript check to confirm no type errors**

  ```powershell
  npx tsc --noEmit
  ```
  Expected: no output (zero errors).

- [ ] **Step 3: Run the test suite to confirm nothing is broken**

  ```powershell
  npm test
  ```
  Expected: all 23 tests pass, 6 suites.

- [ ] **Step 4: Commit**

  ```powershell
  git add src/app/layout.tsx
  git commit -m "feat: add brand themeColor to viewport metadata"
  ```

---

### Task 5: Visual verification

- [ ] **Step 1: Start the dev server**

  ```powershell
  npm run dev
  ```

- [ ] **Step 2: Open http://localhost:3000 in a browser**

  Check the browser tab — it should show the NOIRE "N" monogram (mauve on noir rounded square) instead of the Next.js triangle icon.

- [ ] **Step 3: Stop the dev server**

  Press `Ctrl+C` in the terminal.
