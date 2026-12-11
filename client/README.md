# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Git Workflow

FemmeWorld uses a feature-branch workflow to support
collaborative development and maintain a stable main branch.

### Branch Naming

- feature/feature-name — New functionality
- fix/issue-name — Bug fixes
- docs/document-name — Documentation
- refactor/component-name — Code improvements

### Development Process

1. Switch to the main branch.
2. Pull the latest changes from GitHub.
3. Create a feature branch for the assigned task.
4. Implement and test the assigned functionality.
5. Stage and commit changes with descriptive messages.
6. Push the feature branch to GitHub.
7. Open a pull request targeting main.
8. Request a review from at least one teammate.
9. Resolve feedback and merge conflicts.
10. Merge the approved pull request into main.

### Collaboration Rules

- Do not push directly to main.
- At least one teammate must review each pull request.
- Pull the latest main before starting a new task.
- Communicate changes to shared files before editing them.
- Communicate database and API contract changes.
- Test assigned features before submitting pull requests.
- Never commit .env files, credentials, or node_modules.
- All developers must make meaningful individual commits.
- Do not force push to the main branch.

### API Documentation

The complete API contract is available in
[docs/API_PLAN.md](docs/API_PLAN.md).