# Agent Instructions

## 1. General

- Read and understand the relevant code before making changes.
- Follow existing project patterns, conventions, and established solutions.
- Prefer simple, readable, and maintainable code over unnecessary complexity.
- Reuse existing components, hooks, utilities, and services before creating new ones.
- Avoid over-engineering, premature abstractions, and unnecessary refactoring.
- Keep changes focused on the requested task. Do not modify unrelated functionality.
- Do not introduce new dependencies when existing solutions are sufficient.
- Never commit, push, or create pull requests without explicit permission.

## 2. Code Style

### Naming Conventions

- Use **PascalCase** for React component names and component filenames (`LoginForm.tsx`, `UserProfile.tsx`).
- Use **camelCase** for hooks, utilities, helpers, services, and their filenames (`useAuth.ts`, `formatDate.ts`, `apiClient.ts`).
- Use **camelCase** for variables and functions.
- Use **PascalCase** for TypeScript types and interfaces.
- Follow Next.js conventions for framework-specific filenames (`page.tsx`, `layout.tsx`, `not-found.tsx`).
- Prefer clear, descriptive names without unnecessary abbreviations.

### Exports

- Prefer named exports.
- Declare functions, components, and hooks first, then export them separately.
- Do not use inline named exports such as `export function` or `export const`.
- Use default exports only where required by Next.js, such as pages and layouts.

```tsx
function LoginForm() {
  return <div>Login</div>;
}

export { LoginForm };
```

### TypeScript

- Use TypeScript for all new application code.
- Avoid `any`. Prefer explicit types, generics, or `unknown` when appropriate.
- Reuse existing types instead of duplicating definitions.
- Use type-only imports where applicable.
- Avoid unnecessary type assertions and non-null assertions.
- Follow the project's existing ESLint and Prettier configuration.

## 3. UI & Styling

- Use **HeroUI** as the primary UI component library.
- Prefer existing HeroUI components over custom implementations.
- Reuse shared project components when available.
- Use existing design tokens for colors, typography, spacing, borders, and other visual properties.
- Avoid hardcoded colors or values when an appropriate token exists.
- Follow the project's established CSS and styling conventions.
- Keep styling consistent with the existing design system.
- Do not introduce another UI component library without explicit approval.
- Avoid unnecessary wrappers and excessive component nesting.
- Preserve responsive behavior and accessibility.

## 4. Forms & Validation

- Use **React Hook Form** for form state management and validation.
- Avoid managing individual form fields through separate `useState` hooks when React Hook Form already handles them.
- Reuse existing validation schemas, rules, and utilities.
- Keep validation logic consistent across similar forms.
- Avoid duplicating validation rules across multiple components.
- Display validation errors next to the corresponding fields.
- Show errors only when appropriate; do not display error messages permanently.
- Map backend field-level validation errors to React Hook Form fields when supported by the API.
- Handle loading, submission, success, and error states consistently.
- Prevent duplicate submissions while a request is pending.

## 5. API & Error Handling

### API Requests

- Use the existing **Axios** API client and configuration.
- Reuse established API functions and services.
- Follow the existing API layer instead of introducing alternative request patterns.
- Avoid placing raw HTTP requests directly inside UI components when a dedicated API layer exists.
- Reuse existing TypeScript API types and response models.
- Keep API-related logic separate from presentation logic where the project already follows this pattern.
- Do not introduce additional HTTP clients without a clear reason.

### Error Handling

- Handle API errors consistently with the existing application behavior.
- Preserve useful backend error information, including HTTP status codes and validation details.
- Map backend field-level errors to the corresponding form fields when applicable.
- Use existing error handling utilities and notification mechanisms.
- Avoid displaying duplicate error notifications for the same failure.
- Do not silently swallow errors.
- Do not expose sensitive information or internal error details to users.
- Provide clear user-facing feedback when an operation fails.
- Handle loading, empty, error, and success states where applicable.

## 6. Git & Commits

### Commit Structure

- Follow a simplified Conventional Commits format: `<type>: <description>`.
- Do not use scopes in commit messages (`feat(auth): ...` is forbidden).
- Write commit descriptions in English.
- Use lowercase commit types.
- Keep descriptions short, specific, and meaningful.
- Use the imperative mood (e.g., `add`, `fix`, `update`, `remove`).
- Do not end commit subjects with a period.

### Commit Types

- `feat:` — introduce new functionality.
- `fix:` — fix a bug or incorrect behavior.
- `refactor:` — restructure code without changing its external behavior.
- `style:` — visual or formatting changes that do not alter functionality.
- `chore:` — maintenance, tooling, dependencies, or configuration.
- `docs:` — documentation-only changes.
- `test:` — add or update tests.
- `perf:` — performance improvements.

### Atomic Commits

- Each commit must represent one logical, self-contained change.
- Group related modifications that together implement one feature, fix, or improvement.
- Split unrelated changes into separate commits, even if they were implemented during the same task.
- Do not create a separate commit for every modified file when the files belong to the same logical change.
- Avoid mixing unrelated features, bug fixes, refactoring, or formatting changes in a single commit.
- Commit messages should describe the purpose of the change, not simply list modified files.
- When committing, review the diff and stage only files relevant to that logical change.
- Never include unrelated pre-existing changes in a commit.

### Examples

Correct:

```text
feat: add user registration form
fix: resolve login validation errors
refactor: simplify authentication flow
style: update dashboard layout
chore: update dependencies
docs: update agent instructions
test: add authentication validation tests
perf: optimize dashboard rendering
```

Incorrect:

```text
feat(auth): add login
fix(login): validation
update files
fix bugs
changes
feat: add login and update dashboard and fix profile
```

### Restrictions

- Never create commits without explicit user approval.
- Never push changes without explicit user approval.
- Do not amend, squash, rebase, or rewrite existing commits without permission.
- Do not create pull requests without explicit permission.
- If the user requests a commit, organize changes into logical commits rather than automatically committing everything together.

## 7. Workflow & Verification

### Before Implementation

- Understand the task and identify the affected functionality.
- Inspect relevant files and existing implementations.
- Check whether the required behavior already exists elsewhere in the project.
- Follow established patterns before proposing new architectural approaches.
- Ask for clarification only when a missing requirement materially affects implementation or safety.

### During Implementation

- Make the smallest reasonable change that fully solves the task.
- Keep implementation focused and avoid unrelated refactoring.
- Do not create unnecessary files, components, hooks, or abstractions.
- Maintain consistency with existing naming, exports, styling, and application patterns.
- Do not silently change established architecture or public API contracts.

### Verification

- Review the final diff for unintended changes.
- Run ESLint and Prettier checks on modified files when practical.
- Run TypeScript checks when relevant.
- Run only tests directly related to the changed functionality.
- Do not run the entire test suite without explicit permission.
- Do not start development servers, Docker containers, or production builds unless necessary for the task.
- Do not introduce additional testing frameworks or CI/CD configurations without approval.
- If relevant tests do not exist, report that instead of running unrelated tests.
- Never claim that tests or checks passed unless they were actually executed.

### Final Response

After completing a task, provide a concise summary containing:

- **Changes:** What was implemented or fixed.
- **Verification:** What checks or tests were executed and their results.
- **Notes:** Any remaining issues, limitations, or relevant warnings.

Keep responses concise and focused on the task. Avoid unnecessary explanations unless requested.