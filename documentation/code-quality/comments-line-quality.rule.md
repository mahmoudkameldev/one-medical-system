# Commenting Guidelines

This document defines the commenting conventions used across the codebase.

The goal is to improve readability, maintainability, and collaboration while avoiding unnecessary or redundant comments.

---

# General Rules

- Write comments in **English only**.
- Keep comments concise and meaningful.
- Explain **why**, not **what**, whenever possible.
- Avoid commenting obvious or self-explanatory code.
- Keep comments up to date when the code changes.
- Prefer expressive code over excessive comments.

---

# Standard Comment

Use a standard comment to describe the purpose of a block of code.

```ts
// Purpose: Registers all IPC handlers during application startup.
```

```ts
// Purpose: Creates the main application window.
```

```ts
// Purpose: Loads application configuration from disk.
```

---

# NOTE

Use when additional context is required.

```ts
// NOTE: This method is executed only in development mode.
```

```ts
// NOTE: The renderer process cannot access Node.js APIs directly.
```

---

# TODO

Use for planned improvements or unfinished work.

```ts
// TODO: Add retry logic for failed requests.
```

```ts
// TODO: Replace the temporary implementation with the production version.
```

---

# FIXME

Use when the current implementation contains a known bug.

```ts
// FIXME: Prevent duplicate IPC registrations.
```

```ts
// FIXME: Handle database locking errors correctly.
```

---

# HACK

Use only when a temporary workaround exists.

Every HACK should eventually be removed.

```ts
// HACK: Temporary workaround until Electron fixes this issue.
```

```ts
// HACK: Bypass validation for legacy data.
```

---

# PERF

Use for performance-related decisions or optimizations.

```ts
// PERF: Cache compiled schemas to avoid repeated parsing.
```

```ts
// PERF: Reuse the database connection across requests.
```

---

# SECURITY

Use when a security concern must never be ignored.

```ts
// SECURITY: Validate every IPC payload before processing.
```

```ts
// SECURITY: Never expose this token to the renderer process.
```

---

# WARNING

Use for important behavior that may cause unexpected results.

```ts
// WARNING: Calling this before initialization will throw an error.
```

```ts
// WARNING: This operation permanently deletes local data.
```

---

# TEMP

Use for short-lived code that will be removed soon.

Always include the expected reason or replacement.

```ts
// TEMP: Used until the migration to the new database is completed.
```

---

# DEPRECATED

Use for APIs that should no longer be used.

Always mention the replacement.

```ts
// DEPRECATED: Use UserRepository.findById() instead.
```

---

# Example

Use when an example helps explain a complex API or behavior.

```ts
// Example: register("user:create", handler)
```

---

# Where Comments Should Be Used

Comments are appropriate for:

- Complex business logic.
- Security-sensitive code.
- Performance optimizations.
- Non-obvious implementation details.
- Temporary workarounds.
- Public APIs.
- Architecture decisions.
- Electron IPC communication.
- Database initialization.
- Build configuration.
- Cross-platform behavior.

---

# Where Comments Should NOT Be Used

Avoid comments for:

- Simple variable assignments.
- Obvious loops.
- Self-explanatory functions.
- Trivial conditionals.
- Code that already expresses its intent clearly.

Bad

```ts
// Increment i
i++;
```

Good

```ts
// NOTE: Skip the bootstrap step when running integration tests.
```

---

# React Examples

```tsx
// Purpose: Synchronizes the selected theme with local storage.
```

```tsx
// PERF: Memoize expensive calculations to reduce unnecessary renders.
```

```tsx
// NOTE: This effect intentionally runs only once.
```

---

# Electron Examples

```ts
// Purpose: Registers all IPC channels exposed to the renderer.
```

```ts
// SECURITY: Validate every IPC request before executing.
```

```ts
// WARNING: Never expose unrestricted Node.js APIs through preload.
```

---

# Node.js Examples

```ts
// Purpose: Initializes the HTTP server.
```

```ts
// PERF: Keep a single database connection pool.
```

```ts
// SECURITY: Sanitize all user input before executing queries.
```

---

# Shared/Common Code Examples

```ts
// Purpose: Formats currency values consistently across the application.
```

```ts
// NOTE: This helper is shared between Electron and React.
```

---

# Best Practices

- Prefer readable code over excessive comments.
- Remove outdated comments immediately.
- Use the appropriate comment type.
- Keep comments short and professional.
- Never leave TODO, FIXME, HACK, or TEMP comments unresolved indefinitely.
- Every SECURITY and WARNING comment should describe a real risk.
- Every DEPRECATED comment should include the recommended replacement.

Following these conventions ensures consistent documentation across the React, Electron, Node.js, and shared codebases.
