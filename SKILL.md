---
name: melotonics
description: Comprehensive directory and usage guide for all AI skills configured in the Melotonics project.
---

# melotonics

This skill serves as the central directory for all specialized AI skills available in this project. As an AI agent working on Melotonics, you have access to various specialized skills located in the `.agents/skills/` directory.

## When to use

Use this skill when you need an overview of the available capabilities, design guidelines, best practices, and tools configured for the Melotonics project, or when deciding which specific skill to invoke for a given task.

## Available Skills

- **better-auth-best-practices**: Configure Better Auth server and client, set up database adapters, manage sessions, add plugins, and handle environment variables. Use when users mention Better Auth, betterauth, auth.ts, or need to set up TypeScript authentication with email/password, OAuth, or plugin configuration.
- **deploy-to-vercel**: Deploy applications and websites to Vercel. Use when the user requests deployment actions like "deploy my app", "deploy and give me the link", "push this live", or "create a preview deployment".
- **frontend-design**: Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when the user asks to build web components, pages, artifacts, posters, or applications. Generates creative, polished code and UI design that avoids generic AI aesthetics.
- **next-best-practices**: Next.js best practices - file conventions, RSC boundaries, data patterns, async APIs, metadata, error handling, route handlers, image/font optimization, bundling.
- **seo-audit**: When the user wants to audit, review, or diagnose SEO issues on their site. Also use when the user mentions "SEO audit," "technical SEO," "why am I not ranking," etc.
- **shadcn**: Manages shadcn components and projects — adding, searching, fixing, debugging, styling, and composing UI. Applies when working with shadcn/ui, component registries, presets, --preset codes, or any project with a components.json file.
- **supabase-postgres-best-practices**: Postgres performance optimization and best practices from Supabase. Use this skill when writing, reviewing, or optimizing Postgres queries, schema designs, or database configurations.
- **ui-ux-pro-max**: UI/UX design intelligence for web and mobile. Includes styles, color palettes, UX guidelines, etc. Actions: plan, build, create, design, implement, review, fix, improve, optimize, enhance, refactor, and check UI/UX code.
- **vercel-composition-patterns**: React composition patterns that scale. Use when refactoring components with boolean prop proliferation, building flexible component libraries, or designing reusable APIs. Includes React 19 API changes.
- **vercel-react-best-practices**: React and Next.js performance optimization guidelines from Vercel Engineering. This skill should be used when writing, reviewing, or refactoring React/Next.js code to ensure optimal performance patterns.
- **vercel-react-native-skills**: React Native and Expo best practices for building performant mobile apps. Use when building React Native components, optimizing list performance, implementing animations, or working with native modules.
- **web-design-guidelines**: Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices".

## Instructions

1. **Understand Task Scope:** Analyze the user's objective (e.g., authentication, database optimization, UI design, deployment).
2. **Find the Right Skill:** Consult the Available Skills list above to identify which skills provide the most relevant guidelines.
3. **Read the Rules:** Using your file viewing tools, read the specific `.agents/skills/<skill_name>/SKILL.md` that matches the domain.
4. **Implement Best Practices:** Apply the rules and guidelines defined in the skill documentation to perform the task effectively.
