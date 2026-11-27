# Frontend Architecture

This document describes the architecture and structural conventions of the frontend application.

The frontend is maintained in a **standalone repository**, separate from the backend. It is built with Next.js, React, and TypeScript.

## 1. Feature Architecture

The application follows a **feature-based architecture**, where code is organized by functionality rather than only by technical responsibility.

Each feature is a self-contained part of the application with its own components and composition entry point.

### Feature Structure

Example using the `auth` feature:

```text
src/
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
        AuthHeader.tsx
      auth.server.tsx
```

The structure consists of three main parts:

- `client/` — interactive Client Components.
- `server/` — Server Components.
- `<feature>.server.tsx` — the final server-side composition entry point.

The `client/` and `server/` directories are created when the feature contains components belonging to the respective category.

### Client Components

The `client/` directory contains React Client Components.

- Use the `"use client"` directive at the client boundary.
- Handle user interactions, event handlers, and client-side state.
- May use React hooks such as `useState` and `useEffect`.
- May access browser APIs.
- Must not contain server-only logic or expose secrets.

Client Components may import other Client Components without requiring every imported file to repeat `"use client"`.

### Server Components

The `server/` directory contains React Server Components.

- Do not use the `"use client"` directive.
- Render in the Next.js server environment.
- May fetch data and perform server-side operations.
- May compose and render Client Components.
- Must not use browser APIs or client-only React hooks.

The `server/` directory belongs to the Next.js frontend architecture. It does not represent the backend application, which lives in a separate repository.

### Component Organization

The same organizational rules apply to both `client/` and `server/`.

**Single component:** place the component directly inside its directory.

```text
client/
  LoginForm.tsx
```

**Two or more components:** give each component its own directory.

```text
client/
  LoginForm/
    LoginForm.tsx
    LoginForm.module.css
  RegisterForm/
    RegisterForm.tsx
    RegisterForm.module.css
```

Additional conventions:

- Component names and filenames use PascalCase.
- Component-specific styles, tests, and related files stay alongside their component.
- Avoid unnecessary directory nesting.
- Shared components used across multiple features should live outside individual feature directories.
- Hooks, utilities, and helpers use camelCase filenames.

### Feature Entry Point

Each feature exposes a final Server Component using the following naming convention:

`<feature>.server.tsx`

Example: `auth.server.tsx`

```tsx
import { LoginForm } from "./client/LoginForm/LoginForm";

function Auth() {
  return <LoginForm />;
}

export { Auth };
```

Responsibilities:

- Act as the main composition entry point for the feature.
- Combine the required Server Components and Client Components.
- Expose a ready-to-render component to Next.js pages.
- Keep feature composition separate from route definitions.
- Remain a Server Component without `"use client"`.

The entry point must not contain client-side state, browser APIs, or client-only hooks.

### Page Integration

Next.js pages should remain minimal and delegate feature rendering to the corresponding entry point.

Example: `src/app/login/page.tsx`

```tsx
import { Auth } from "@/features/auth/auth.server";

export default function Page() {
  return <Auth />;
}
```

Pages should primarily handle route-level integration rather than implement feature-specific UI logic.

### Architecture Rules

- All application features belong to `src/features/<feature>/`.
- Place Client Components inside `client/`.
- Place Server Components inside `server/`.
- Expose each feature through `<feature>.server.tsx`.
- Use the feature entry point when integrating features into Next.js pages.
- Keep Server/Client Component boundaries compatible with Next.js.
- Prefer Server Components unless client-side functionality is required.
- Avoid duplicating functionality across features.
- Keep component organization consistent and predictable.
- Do not introduce unnecessary abstractions or directory nesting.