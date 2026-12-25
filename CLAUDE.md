# Ultravein — Claude Guidelines & Project Rules

This document outlines the mandatory engineering standards, workflow rules, and coding conventions for Claude and other AI agents working on the Ultravein codebase.

---

## 1. Core Workflow & Git Rules

- **Conventional Commits**: Every commit message must strictly follow the Conventional Commits specification (e.g., `feat:`, `fix:`, `test:`, `docs:`, `chore:`, `build:`, `refactor:`).
- **Explicit Commits Only**: Never create git commits automatically. Create commits only when the user explicitly instructs to do so.
- **Never Push**: Never run `git push` or publish commits to a remote repository under any circumstances unless explicitly directed by the user.
- **Language Policy**:
  - All source code, identifiers, comments, documentation, and commit messages **must be in English**.
  - Direct communication with the user is conducted in **Polish** (unless the user initiates another language).

---

## 2. General Coding Standards

- **Strict Ban on `var`**: The `var` keyword is **strictly forbidden everywhere** (production code, tests, helper scripts), in TypeScript and in C#.
- **Explicit Types**: Always declare the type of variables, fields, parameters, and return values (e.g., `const slug: string = 'iv-steps';`).
- **Code Style**: Follow modern Angular and TypeScript idioms while prioritizing readability. Formatting is defined by Prettier (`apps/website/client/.prettierrc`).
- **Architecture & Structure**: Refer to [README.md](README.md) for the repository layout and to [apps/website/client/README.md](apps/website/client/README.md) for the pages and folders of the website.

---

## 3. Testing Standards

Website tests live next to the code they cover (`*.spec.ts`) and run with `npm test` in `apps/website/client`.

- **Framework**: Use **Vitest** with Angular `TestBed`. Tests of the planned ASP.NET Core server use **NUnit** (4.x) with **FluentAssertions**, never legacy NUnit `Assert` methods.
- **Test Structure (AAA)**: Every test must follow the Arrange-Act-Assert pattern with explicit lowercase comments:
  ```ts
  // arrange

  // act

  // assert
  ```
- **3-Part Naming Convention**: Test names must strictly follow the three-part convention:
  `UnitOfWork_StateUnderTest_ExpectedBehavior`
  *(e.g., `getProgram_WhenSlugIsUnknown_ReturnsUndefined`)*.

---

## Gates

Run in `apps/website/client`; both must pass before a change is reported as done:

- `npm test -- --watch=false`
- `npm run build`
