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