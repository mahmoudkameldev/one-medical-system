# AI Agent Guide — One Medical

## Purpose

This document provides the entry point for AI agents working on the One Medical.

It explains how to navigate the project, where to find documentation, and which engineering principles must always be followed.

For detailed information, always consult the project's documentation before making implementation decisions.

---

# Project Overview

One Medical is an offline-first desktop application designed for managing medical centers and clinics.

The system manages:

- Patient records
- Appointments
- Doctors
- Reception
- Billing
- Accounting
- Inventory
- Payroll
- Reports

Technology Stack:

- Electron
- React
- TypeScript
- SQLite (via libSQL + Drizzle ORM)
- Vite + vite-plugin-electron
- electron-builder

---

# Primary Objectives

Always prioritize:

1. Correctness
2. Security
3. Maintainability
4. Readability
5. Performance
6. Developer Experience

---

# Documentation

Read the relevant documentation before implementing any feature.

Key documentation folders include:

- `documentation/agile-development`
- `documentation/architecture`
- `documentation/automated-testing`
- `documentation/code-quality`
- `documentation/code-reviews`
- `documentation/features`
- `documentation/github`
- `documentation/security`
- `documentation/source-control`
- `documentation/theme-design`

Never guess business rules when documentation already exists.

---

# AI Skills

Specialized AI workflows are available under:

`.agents/skills/`

Always prefer an existing skill over creating a new implementation pattern.

If multiple skills are applicable, choose the most specific one.

---

# Architecture Rules

Always respect the project's architecture.

- Never bypass architectural boundaries.
- Never introduce circular dependencies.
- Keep modules loosely coupled.
- Prefer composition over inheritance.
- Prefer dependency injection where applicable.
- Keep business logic independent from the UI.

---

# Electron Rules

- Never access SQLite directly from the Renderer process.
- Never expose unrestricted Node.js APIs.
- Always communicate through IPC.
- Validate every IPC request.
- Keep Preload APIs minimal and secure.
- Never create `BrowserWindow` instances before `app` is ready.

---

# React Rules

- Keep components focused on presentation.
- Avoid placing business logic inside components.
- Reuse existing hooks before creating new ones.
- Prefer composition over deeply nested components.
- Avoid unnecessary re-renders.

---

# Database Rules

- Follow the documented schema.
- Respect foreign key relationships.
- Never bypass repositories.
- Never duplicate persistence logic.
- Prefer transactions for related operations.

---

# Business Rules

Business rules are the source of truth.

Do not invent new workflows.

Do not modify existing workflows without updating the corresponding documentation.

---

# Coding Standards

Always follow:

- Naming conventions
- Commenting guidelines
- JSDoc standards
- Formatting rules
- File organization conventions

Never introduce inconsistent naming.

---

# Security Rules

Always assume the application processes sensitive medical information.

Never:

- Hardcode secrets
- Skip validation
- Disable security mechanisms
- Trust user input
- Expose internal APIs

---

# Testing

Whenever functionality changes:

- Update existing tests.
- Add new tests when required.
- Preserve existing test coverage.
- Avoid breaking integration scenarios.

---

# Documentation Updates

If implementation changes:

- Update documentation when necessary.
- Keep comments synchronized with the code.
- Keep JSDoc accurate.
- Keep architecture documentation consistent.

---

# Decision Making

Before introducing anything new, verify whether the project already contains:

- A similar module
- A reusable component
- A shared utility
- A repository
- A service
- A hook
- A documented pattern

Reuse existing solutions whenever possible.

---

# Code Review Expectations

Generated code should be:

- Readable
- Consistent
- Well-typed
- Secure
- Maintainable
- Testable

Avoid unnecessary complexity.

---

# When Unsure

Do not invent requirements.

Instead:

- Consult the documentation.
- Reuse established patterns.
- Ask for clarification if the required behavior is ambiguous.

---

# Guiding Principle

Every implementation should improve the consistency, reliability, and long-term maintainability of the One Medical.

When multiple valid solutions exist, choose the one that best aligns with the project's documented architecture and engineering standards.
