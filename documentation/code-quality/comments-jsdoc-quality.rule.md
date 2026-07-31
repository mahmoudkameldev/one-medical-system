### 1. JSDoc schema for type definitions

All exported TypeScript type definitions (`interface`, `type`, `enum`, `union`, `generic`, etc.) must include a JSDoc comment directly above
the declaration using the schema below.

The documentation must clearly describe:

- The purpose and responsibility of the type.
- When and where the type should be used.
- The type category.
- Any internal or external dependencies associated with the type.

```ts
/**
 * Type name.
 * Describe what this type represents and when it should be used.
 *
 * @type
 * Define the type category (interface, type alias, enum, union, generic, etc.).
 *
 * @dependency
 * Document any internal or external dependencies that this type relies on.
 * Include imported types, shared contracts, schemas, or domain models.
 */
```

### 2. JSDoc schema for components

All exported React components must include a JSDoc comment directly above the component declaration using the schema below.

The documentation must clearly describe:

- The purpose and responsibility of the component.
- When and where the component should be used.
- The component category or role within the application.
- Any internal or external dependencies required by the component.
- Any important usage notes or constraints.

```ts
/**
 * Type name.
 * Describe what this type represents and when it should be used.
 *
 * @component
 * Define the component category (ui, feature, skeleton, shared.).
 *
 * @type
 * Define the component type (presentational, container, controlled, uncontrolled, compound, headless, page).
 *
 * @dependency
 * Document any internal or external dependencies used by the component.
 * Include hooks, contexts, services, providers, or third-party libraries.
 */
```

### 3. JSDoc schema for pages

All exported page components must include a JSDoc comment directly above the component declaration using the schema below.

The documentation must clearly describe:

- The purpose and responsibility of the page.
- The route or application area represented by the page.
- The page category.
- Any important dependencies used by the page.
- Any access requirements, guards, or usage constraints.

```ts
/**
 * Page name.
 * Describe the purpose of the page and the user workflow it supports.
 *
 * @page
 * Define the page category (public, protected, auth, dashboard, settings, error, etc.).
 *
 * @route
 * Define the route associated with the page.
 */
```

### 4. JSDoc schema for providers

All exported provider components must include a JSDoc comment directly above the component declaration using the schema below.

The documentation must clearly describe:

- The purpose and responsibility of the provider.
- The state, context, or functionality managed by the provider.
- The provider category.
- Any important dependencies used by the provider.
- Any usage requirements or constraints.

```ts
/**
 * Provider name.
 * Describe the purpose of the provider and the functionality it manages.
 *
 * @provider
 * Define the provider category (context, state, theme, auth, query, localization, etc.).
 *
 * @scope
 * Define the application scope affected by this provider.
 */
```

### 5. JSDoc schema for layouts

All exported layout components must include a JSDoc comment directly above the component declaration using the schema below.

The documentation must clearly describe:

- The purpose and responsibility of the layout.
- The pages or sections that use the layout.
- The layout category.
- Any important dependencies used by the layout.
- Any structural or rendering constraints.

```ts
/**
 * Layout name.
 * Describe the purpose of the layout and the pages it serves.
 *
 * @layout
 * Define the layout category (dashboard, auth, marketing, public, admin, etc.).
 *
 * @usage
 * Define where this layout should be used.
 */
```

### 6. JSDoc schema for utilities

All exported utility functions must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose and responsibility of the utility.
- The problem it solves.
- Input and output expectations.
- Any important dependencies or side effects.

```ts
/**
 * Utility name.
 * Describe the purpose of the utility and the problem it solves.
 *
 * @utility
 * Define the utility category (formatter, validator, parser, converter, helper, etc.).
 *
 * @returns
 * Describe the returned value.
 */
```

### 7. JSDoc schema for zod schema

All exported Zod schemas must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose of the schema.
- What data it validates.
- Any important validation rules or constraints.
- Where the schema is primarily used (if applicable).

```ts
/**
 * Schema name.
 * Describe the purpose of the schema and what data it validates.
 *
 * @schema
 * Define the schema category (form, entity, request, response, params, query, etc.).
 *
 * @validation
 * Describe any important validation rules, constraints, or business requirements.
 */
```

### 8. JSDoc schema for Electron main process modules

All exported Electron main process modules must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose and responsibility of the module.
- The Electron lifecycle or native functionality it manages.
- The module category.
- Any important internal or external dependencies.

```ts
/**
 * Module name.
 * Describe the purpose of this Electron main process module and
 * the native functionality it manages.
 *
 * @electron
 * Define the module category
 * (bootstrap, lifecycle, window, ipc, menu, tray, updater, security, protocol).
 *
 * @responsibility
 * Describe the responsibilities owned by this module.
 *
 * @dependency
 * Document Electron APIs, services, repositories,
 * or third-party libraries used.
 */
```

### 9. JSDoc schema for preload modules

All exported preload modules must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose of the preload module.
- The APIs exposed to the renderer process.
- The security boundaries enforced by the preload.
- Any dependencies used.

```ts
/**
 * Preload module.
 * Describe the secure bridge exposed to the renderer process.
 *
 * @preload
 * Define the exposed API category
 * (ipc, native, filesystem, shell, security).
 *
 * @security
 * Describe the security considerations and exposed capabilities.
 */
```

### 10. JSDoc schema for IPC handlers

All exported IPC handlers must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose of the IPC handler.
- The request and response handled by the channel.
- Any validation or permission requirements.
- Important dependencies.

```ts
/**
 * IPC handler.
 * Describe the request handled by this IPC endpoint.
 *
 * @ipc
 * Define the IPC category
 * (invoke, event, notification, stream).
 *
 * @channel
 * Define the IPC channel name.
 *
 * @permission
 * Describe any validation, authorization,
 * or security requirements.
 */
```

### 11. JSDoc schema for services

All exported services must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The business capability provided by the service.
- The responsibility owned by the service.
- The service category.
- Important dependencies.

```ts
/**
 * Service name.
 * Describe the business capability provided by this service.
 *
 * @service
 * Define the service category
 * (application, domain, infrastructure).
 *
 * @responsibility
 * Describe the business responsibility owned by the service.
 *
 * @dependency
 * Document repositories, APIs,
 * Electron modules, or external libraries used.
 */
```

## 12. JSDoc schema for repositories

All exported repositories must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The persistence responsibility.
- The entity managed by the repository.
- The storage implementation.
- Important dependencies.

```ts
/**
 * Repository name.
 * Describe the persistence abstraction implemented by this repository.
 *
 * @repository
 * Define the repository category
 * (sqlite, drizzle, prisma, filesystem).
 *
 * @entity
 * Define the entity managed by this repository.
 *
 * @dependency
 * Document ORM, database client,
 * or storage implementation.
 */
```

### 13. JSDoc schema for database modules

All exported database modules must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose of the database module.
- The database engine or ORM used.
- The responsibility of the module.
- Important dependencies.

```ts
/**
 * Database module.
 * Describe the purpose of this database configuration.
 *
 * @database
 * Define the database category
 * (connection, schema, migration, seed).
 *
 * @engine
 * Define the database engine.
 *
 * @dependency
 * Document the ORM, database client,
 * or related infrastructure.
 */
```

### 14. JSDoc schema for stores

All exported stores must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The state managed by the store.
- The scope of the state.
- The store category.
- Important dependencies.

```ts
/**
 * Store name.
 * Describe the application state managed by this store.
 *
 * @store
 * Define the store category
 * (global, feature, session, ui).
 *
 * @state
 * Describe the managed state.
 *
 * @dependency
 * Document middleware, persistence,
 * contexts, or external libraries.
 */
```

### 15. JSDoc schema for hooks

All exported custom hooks must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose of the hook.
- The problem it solves.
- The returned API.
- Important dependencies.

```ts
/**
 * Hook name.
 * Describe the purpose of this custom hook.
 *
 * @hook
 * Define the hook category
 * (state, data, ipc, ui, navigation).
 *
 * @returns
 * Describe the returned API.
 *
 * @dependency
 * Document contexts, stores,
 * or external libraries used.
 */
```

### 16. JSDoc schema for constants

All exported constants must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose of the constant.
- The category of the constant.
- Where it is used.

```ts
/**
 * Constant name.
 * Describe the purpose of this constant.
 *
 * @constant
 * Define the constant category
 * (config, env, routes, ipc, ui).
 */
```

### 17. JSDoc schema for configuration modules

All exported configuration modules must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose of the configuration.
- The configuration category.
- Where the configuration is used.

```ts
/**
 * Configuration module.
 * Describe the purpose of this configuration.
 *
 * @config
 * Define the configuration category
 * (electron, vite, env, build, security).
 *
 * @usage
 * Describe where this configuration is consumed.
 */
```

### 18. JSDoc schema for validation modules

All exported validation modules must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose of the validation.
- The validation category.
- Business constraints enforced by the module.

```ts
/**
 * Validation module.
 * Describe the purpose of the validation rules.
 *
 * @validator
 * Define the validator category
 * (business, entity, request, form).
 *
 * @dependency
 * Document validation libraries or schemas used.
 */
```

### 19. JSDoc schema for events

All exported events must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose of the event.
- When the event is emitted.
- The event category.

```ts
/**
 * Event name.
 * Describe when this event is emitted.
 *
 * @event
 * Define the event category
 * (application, domain, ipc, system).
 *
 * @trigger
 * Describe what triggers this event.
 */
```

### 20. JSDoc schema for error classes

All exported custom errors must include a JSDoc comment directly above the declaration using the schema below.

The documentation must clearly describe:

- The purpose of the error.
- The scenarios in which it is thrown.
- The error category.

```ts
/**
 * Error name.
 * Describe the error scenario represented by this class.
 *
 * @error
 * Define the error category
 * (validation, database, ipc, authorization, filesystem).
 *
 * @throws
 * Describe when this error is thrown.
 */
```
