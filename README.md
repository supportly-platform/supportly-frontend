# Supportly Frontend

## Feature architecture

Application features live in `src/features/<feature-name>` and are split by
rendering boundary:

```text
features/
  auth/
    client/
      LoginForm/
        LoginForm.tsx
        LoginForm.module.css
      RegisterForm/
        RegisterForm.tsx
        RegisterForm.module.css
    server/
      Brand/
      Layout/
    auth.server.tsx
```

- `client/` contains only interactive React components and must use
  `"use client"`.
- `server/` contains server components without `"use client"`.
- `<feature>.server.tsx` is the server-side composition entry point. It may
  compose client components, but it must not contain client-only logic.
- A single component can live directly in `client/` or `server/`; when there
  are multiple components, each gets its own PascalCase folder.
- Component-specific styles, tests, and supporting files stay next to the
  component they belong to.
- Route `page.tsx` files should import the feature composition entry point and
  only render it.
