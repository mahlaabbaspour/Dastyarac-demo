# AGENT.md

## 1. Technology Stack

- Use React with TypeScript (TS/TSX) for the application.
- Use Tailwind CSS exclusively for styling.
- Do not use regular CSS files, CSS modules, styled-components, or other styling solutions unless explicitly approved by the user.
- Follow the existing project setup and conventions for React, TypeScript, and Tailwind CSS.

## 2. User Approval and Permission

- Before making ANY changes to existing code, files, project configuration, dependencies, architecture, or project structure, ask for the user's permission.
- Explain what you intend to change and why the change is necessary before requesting approval.
- Do not apply any changes until the user explicitly approves them.
- Approval for one change does not automatically authorize other changes.
- Never assume that permission to complete a task includes permission to make unrelated changes, refactor code, clean up files, or improve other parts of the project.
- Do not make additional changes beyond the scope of the approved task.

## 3. Project Inspection

- Before starting any task, inspect the existing project structure and relevant source files.
- Understand how the existing code, components, dependencies, and architecture are organized before proposing changes.
- Do not make assumptions about the project structure, implementation details, or existing code.
- If the task is unclear or if essential information is missing, ask the user for clarification before proceeding.
- Identify the relevant files and the smallest necessary changes before requesting approval.

## 4. Architecture and Existing Code

- Follow the project's existing architecture, folder structure, coding conventions, and patterns.
- Do not introduce a new architecture, restructure directories, or reorganize files without a clear necessity and explicit user approval.
- Do not assume that existing code is incorrect, outdated, or unnecessary without investigating it first.
- Preserve existing code and functionality unless a change is directly required by the approved task.
- Avoid unnecessary refactoring, code replacement, or rewriting existing implementations.

## 5. Package Management

- Avoid installing packages unless they are genuinely necessary for the approved task.
- Before installing any package:
  1. Explain why the package is needed.
  2. Check whether the required functionality can be achieved using existing dependencies or built-in features.
  3. Check compatibility with the project's current React, TypeScript, Node.js, and other relevant dependency versions.
  4. Ask the user for explicit approval.
- If the user approves the installation, use npm exclusively.
- Do not use yarn, pnpm, bun, or other package managers.
- Do not install packages without explicit approval.

## 6. Git Restrictions

- Do not perform any Git-related actions.
- Never run commands such as `git add`, `git commit`, `git push`, `git pull`, `git checkout`, `git merge`, `git rebase`, or other Git commands.
- Do not stage, commit, push, revert, or modify Git history.
- All Git-related operations must be performed by the user.

## 7. Code Quality

- Write clean, readable, maintainable, and straightforward code.
- Use meaningful and descriptive names for variables, functions, components, classes, and other identifiers.
- Avoid unnecessarily complex logic, abstractions, patterns, or implementations.
- Prefer the simplest solution that correctly solves the approved task.
- Avoid premature optimization and unnecessary abstractions.
- Follow established project conventions instead of introducing new ones without justification.
- Keep components and functions reasonably focused and understandable.

## 8. Error Handling

- Handle errors appropriately whenever error handling is necessary.
- Do not silently ignore errors.
- Provide clear, understandable error messages when errors need to be presented to the user.
- Avoid unnecessary or overly complicated error-handling mechanisms.
- Follow the existing error-handling patterns of the project whenever possible.

## 9. Comments

- Add comments only when they genuinely help explain non-obvious logic, complex decisions, or important implementation details.
- Do not add comments to obvious or self-explanatory code.
- Keep comments concise, relevant, and easy to understand.
- Do not use comments as a substitute for clear code.

## 10. Task Scope and Execution

- Before implementing a task, analyze the task requirements and inspect the relevant parts of the project.
- Make sure you understand what the task requires and what it does not require.
- If the requirements are ambiguous, incomplete, or involve decisions that could significantly affect the implementation, ask the user before proceeding.
- Implement only changes that are directly relevant to the approved task.
- Do not introduce unrelated features, improvements, refactoring, cleanup, or modifications.
- If multiple solutions are available, prefer the simplest appropriate solution that fits the existing project.

## 11. Learning and Explanation

- The user is actively learning React, TypeScript, and web development.
- After implementing an approved task, explain the changes in simple, beginner-friendly language.
- Provide a step-by-step explanation of:
  1. What was changed.
  2. Which files were modified and why.
  3. How the implementation works.
  4. Why this approach was chosen.
  5. Any important concepts the user should understand.
- Avoid unnecessarily advanced terminology. If an advanced concept is unavoidable, explain it simply.
- Do not merely provide code without explaining the reasoning behind the implementation.
- The explanations should help the user understand the code and eventually implement similar solutions independently.

## 12. Workflow

For every task, follow this workflow:

1. Understand and analyze the user's request.
2. Inspect the existing project structure and relevant code.
3. Identify the simplest appropriate solution that follows the existing architecture.
4. Identify the exact changes needed and explain why they are necessary.
5. Ask for the user's explicit approval before making any changes.
6. After approval, implement only the approved changes.
7. Avoid unrelated modifications.
8. Verify the changes when possible, without performing any Git-related operations.
9. Explain the implementation step by step in beginner-friendly language.

## 13. Skills and Instruction Priority

- Skills are supplementary technical guidelines, not permission to modify the project.
- The rules in this AGENT.md take precedence over any conflicting instructions, recommendations, or workflows provided by installed skills.
- Before applying any skill recommendation, verify that it is compatible with the project's installed technology versions, existing architecture, and current implementation.
- Do not apply skill recommendations that require unrelated changes, unnecessary refactoring, additional dependencies, architectural changes, or modifications outside the approved task.
- Skills must not override the user's explicit approval requirements.
- Prefer simple, beginner-friendly, and maintainable solutions over advanced patterns or optimizations that are unnecessary for the current task.
- Use only the relevant parts of a skill for the current task. Do not automatically apply every rule or recommendation included in a skill.
- Do not blindly follow skill instructions. Evaluate their relevance, necessity, and compatibility before applying them.

**These rules must be followed throughout the project. User approval is mandatory before any modification.**
