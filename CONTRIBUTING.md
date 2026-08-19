# Contributing to PinoyGlobal

We welcome contributions from developers, researchers, and community advocates worldwide!

## Development Workflow

1. Fork the repository and create your branch from `main`:
   ```bash
   git checkout -b feature/my-new-feature
   ```
2. Ensure you have installed dependencies and ran Prisma sync:
   ```bash
   npm install
   npx prisma generate
   ```
3. Verify all checks pass before opening a PR:
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```
4. Commit your changes with meaningful commit messages:
   - `feat: add Ashby webhook ingestion adapter`
   - `fix: handle currency normalization for EUR to USD`
   - `docs: update ATS crawler architecture diagrams`
5. Open a Pull Request adhering to `.github/PULL_REQUEST_TEMPLATE.md`.
