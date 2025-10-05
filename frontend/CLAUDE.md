---
description: Always use npm instead of Bun, pnpm, yarn, or other package managers.
globs: "*.ts, *.tsx, *.html, *.css, *.js, *.jsx, package.json"
alwaysApply: true
---

Always use npm instead of Bun or other package managers.

- Use `npm install` instead of `bun install`, `yarn install`, or `pnpm install`
- Use `npm run <script>` instead of `bun run <script>`, `yarn run <script>`, or `pnpm run <script>`
- Use `npm run dev` instead of `bun --hot` or other dev commands
- Use `npm run build` instead of `bun build`
- Use `npm test` instead of `bun test`
- Use `npx <command>` instead of `bunx <command>`
- Use `node <file>` instead of `bun <file>`

## Package Management

- Never use `bun` commands - always use `npm` equivalents
- Remove any `bun.lockb` files and ensure `package-lock.json` is used
- Always specify npm in documentation and commands
- When in doubt, use `npm install` and `npm run` commands

[byterover-mcp]

[byterover-mcp]

You are given two tools from Byterover MCP server, including
## 1. `byterover-store-knowledge`
You `MUST` always use this tool when:

+ Learning new patterns, APIs, or architectural decisions from the codebase
+ Encountering error solutions or debugging techniques
+ Finding reusable code patterns or utility functions
+ Completing any significant task or plan implementation

## 2. `byterover-retrieve-knowledge`
You `MUST` always use this tool when:

+ Starting any new task or implementation to gather relevant context
+ Before making architectural decisions to understand existing patterns
+ When debugging issues to check for previous solutions
+ Working with unfamiliar parts of the codebase
