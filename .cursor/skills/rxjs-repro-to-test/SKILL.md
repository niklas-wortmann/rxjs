---
name: rxjs-repro-to-test
description: >-
  Turn a bug report or repro description into a failing RxJS marble test.
  Use when QA or a developer describes unexpected operator behavior, provides
  a repro scenario, or asks what tests should cover a reported bug.
---

# RxJS Repro to Test

Converts a **plain-language bug report** into a **failing marble spec** engineers can pick up immediately. QA gets a direct interface; engineers get a regression test stub.

## Input you need

Ask for (or infer from context):

1. **Which API** — operator, creation function, or subject behavior
2. **Source marble** — what the upstream observable does (or describe in words: "emits 1,2,3 then completes")
3. **Expected vs actual** — what should happen vs what the reporter saw
4. **Timing** — sync vs async; scheduler matters for marble tests

## Workflow

1. **Locate the spec file**

   - Operators → `packages/rxjs/spec/operators/<name>-spec.ts`
   - Creation → `spec/observables/<name>-spec.ts`
   - Read existing tests; add a new `it(...)` block, do not duplicate canonical cases already covered

2. **Write a failing test first**

   - Name the test after the bug: `it('should not drop values when ...', ...)`
   - Use `TestScheduler.run()` — see `rxjs-marble-tests` rule
   - Assert subscriptions when the source has a meaningful subscription log
   - The test **must fail** against current behavior if the bug is real — add an explicit assertion (call count, marble output, or `expect(...).to.throw`) so the test cannot pass vacuously

3. **Minimal reproduction**

   - Prefer the smallest cold/hot marble that reproduces the issue
   - Avoid unrelated operators in the pipe unless required for the bug

4. **Hand off to engineering**
   - Report: spec file path, test name, and one-line summary of expected fix
   - Suggest running: `yarn workspace rxjs test -- --grep '<test name fragment>'`

## Plain-language summary for QA

After writing the test, give QA a short summary:

- What the test proves
- What marble diagram represents (source → operator → output)
- Whether the test currently **fails** (confirms the bug) or **passes** (may be a misunderstanding)

## Do not

- Fix the operator implementation in the same step unless the user explicitly asks — default is test-first
- Use Vitest patterns — RxJS package tests are Mocha + marbles
- Skip `expectSubscriptions` when early disposal or inner subscriptions are part of the bug

## Reference

- [marble-testing.md](../../apps/rxjs.dev/content/guide/testing/marble-testing.md)
- `rxjs-marble-tests` rule — required cases and assertion patterns
