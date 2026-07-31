### 1. Naming Conventions

This document defines the naming conventions used across the codebase. All contributors must follow these conventions to ensure consistency,
readability, and maintainability.

---

### 2. General Rules

- Use English only.
- Use meaningful and descriptive names.
- Avoid abbreviations unless they are widely recognized.
- Prefer clarity over brevity.
- Names should clearly communicate responsibility and intent.

---

### 3. Files and Directories

#### 3.1. Components

Use kebab-case with a component suffix.

```txt
button.<feat>.tsx
sidebar-item.<feat>.tsx
user-card.<feat>.tsx
```

#### 3.2.Pages

Use kebab-case with a page suffix.

```txt
login.page.tsx
dashboard.page.tsx
articles.page.tsx
```

#### 3.3. Layouts

Use kebab-case with a layout suffix.

```txt
dashboard.layout.tsx
auth.layout.tsx
```

#### 3.4. Providers

Use kebab-case with a provider suffix.

```txt
auth.provider.tsx
query.provider.tsx
root.provider.tsx
```

#### 3.5.Hooks

Use kebab-case with a hook suffix.

```txt
use-auth.hook.ts
use-theme.hook.ts
```

#### 3.6. Services

Use kebab-case with a service suffix.

```txt
auth.service.ts
article.service.ts
```

#### 3.7. Utilities

Use kebab-case with a utility suffix.

```txt
format-date.utility.ts
generate-slug.utility.ts
```

#### 3.8. Types

Use kebab-case with a type suffix.

```txt
user.d.ts
article.d.ts
```

#### 3.9. Enums

Use kebab-case with an enum suffix.

```txt
user-role.enum.ts
article-status.enum.ts
```

#### 3.10. Constants

Use kebab-case with a constant suffix.

```txt
api.constant.ts
storage.constant.ts
```

## Schemas

Use kebab-case with a schema suffix.

```txt
login.schema.ts
article.schema.ts
```

## Stories

Use the component name followed by `.stories.tsx`.

```txt
button.stories.tsx
sidebar.stories.tsx
```

## Tests

Use the file name followed by `.test.ts` or `.spec.ts`.

```txt
button-<feat>.spec.tsx
cn-util.spec.ts
```

---

# React Components

Use PascalCase.

```ts
export function LoginForm() {}
export function SidebarItem() {}
export function UserProfileCard() {}
```

---

# Interfaces

Use PascalCase and Prefix interfaces with `I`.

```ts
interface IUser {}
interface IArticle {}
interface IAuthContext {}
```

---

# Types

Use PascalCase and Prefix interfaces with `T`.

```ts
type TUserRole = string;
type TArticleStatus = string;
```

---

# Enums

Use PascalCase, with in end name write 'Enum' and use cont for best practice

```ts
const enum UserRoleEnum {}
const enum ArticleStatusEnum {}
```

Enum members must use UPPER_SNAKE_CASE.

```ts
enum UserRole {
    ADMIN = "ADMIN",
    EDITOR = "EDITOR",
}
```

---

# Variables

Use camelCase.

```ts
const userName = "";
const articleCount = 0;
```

---

# Functions

Use camelCase and start with a verb.

```ts
function getUser() {}
function createArticle() {}
function updateProfile() {}
function deleteArticle() {}
```

---

# Boolean Variables

Use prefixes that clearly indicate a boolean value.

```ts
isLoading;
isAuthenticated;
hasPermission;
canEdit;
shouldRedirect;
```

---

# Constants

Use UPPER_SNAKE_CASE.

```ts
const API_URL = "";
const MAX_FILE_SIZE = 5000;
```

---

# Environment Variables

Use UPPER_SNAKE_CASE.

```env
VITE_API_URL=
VITE_APP_NAME=
VITE_SENTRY_DSN=
```

---

# React Query

Query keys must be camelCase arrays.

```ts
["articles"][("article", articleId)]["currentUser"];
```

---

# Event Handlers

Prefix handlers with `handle`.

```ts
handleSubmit;
handleLogin;
handleDelete;
handleOpenModal;
```

---

# Custom Hooks

Must start with `use`.

```ts
useAuth;
useTheme;
useArticles;
```

---

# Contexts

Use PascalCase and end with Context.

```ts
AuthContext;
ThemeContext;
```

---

# Stores

Use PascalCase and end with Store.

```ts
AuthStore;
ThemeStore;
```

---

# Services

Use PascalCase and end with Service.

```ts
AuthService;
ArticleService;
```

---

# API Functions

Use action-based naming.

```ts
getArticles;
getArticleById;
createArticle;
updateArticle;
deleteArticle;
```
