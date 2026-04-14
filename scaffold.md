# New Repo Scaffold Prompt

Use the prompt below in a brand new repository when you want an assistant to scaffold the initial project structure for LegiTrack.

The goal is to create the repository skeleton and basic tooling only, not real application logic.

---

## Prompt

```text
Scaffold a new repository for a personal project called LegiTrack.

Important constraints:
- Do NOT implement real application features yet.
- Do NOT build the actual fetch/post pipeline yet.
- Do NOT write business logic beyond placeholders and thin examples.
- Focus only on repository scaffolding, tooling, folder structure, configuration, and minimal starter files.

Project direction:
- Cloud provider: AWS
- App language: TypeScript
- Infrastructure as code: Terraform
- Runtime model: EventBridge Scheduler + Lambda + SQS + RDS PostgreSQL
- Package manager: pnpm
- Node version target: current LTS

Architecture goals:
- 4 Lambda apps:
  - fetch-dispatcher
  - fetch-consumer
  - post-dispatcher
  - post-consumer
- shared packages for:
  - config
  - contracts
  - database
  - domain
  - legiscan
  - posting
  - providers
  - observability
- Terraform layout with:
  - infra/terraform/environments/dev
  - infra/terraform/environments/prod
  - infra/terraform/modules
- tests layout with:
  - tests/integration
  - tests/contract
  - tests/e2e

Please create the repo with this approximate structure:

LegiTrack/
  apps/
    fetch-dispatcher/
    fetch-consumer/
    post-dispatcher/
    post-consumer/
  packages/
    config/
    contracts/
    database/
    domain/
    legiscan/
    posting/
    providers/
    observability/
  infra/
    terraform/
      environments/
        dev/
        prod/
      modules/
  tests/
    integration/
    contract/
    e2e/
  project-docs/
  package.json
  pnpm-workspace.yaml
  tsconfig.base.json
  .gitignore
  README.md

What I want scaffolded:

1. Root workspace files
- `package.json` configured for a pnpm workspace
- `pnpm-workspace.yaml`
- `tsconfig.base.json`
- `.gitignore` appropriate for Node, TypeScript, Terraform, logs, env files, and build output
- `.editorconfig`
- `README.md` with a short repo overview and setup steps

2. App packages under `apps/`
- one package per Lambda app
- each app should have:
  - `package.json`
  - `tsconfig.json`
  - `src/handler.ts`
  - `src/bootstrap.ts`
  - `README.md`
- handlers should be placeholders only
- no real business logic

3. Shared packages under `packages/`
- create each package with:
  - `package.json`
  - `tsconfig.json`
  - `src/index.ts`
  - `README.md`
- keep exports minimal and placeholder-oriented
- add a small example type in `contracts`
- add a small env parsing placeholder in `config`
- add a database module placeholder in `database`

4. Terraform structure under `infra/terraform/`
- `environments/dev` and `environments/prod`
- `modules` directory with placeholder subdirectories for:
  - network
  - data
  - messaging
  - application
  - monitoring
- in each environment create starter files:
  - `main.tf`
  - `variables.tf`
  - `outputs.tf`
  - `terraform.tfvars.example`
- root Terraform files should be valid placeholders with comments, not a full deployment

5. Testing structure
- add starter `README.md` files or placeholder files for integration, contract, and e2e tests
- do not implement real tests yet

6. Documentation
- create a concise `project-docs/ARCHITECTURE.md` summarizing the intended AWS architecture
- create a concise `project-docs/PROJECT_STRUCTURE.md` summarizing the repository layout
- create a concise `project-docs/DATA_FLOW.md` summarizing planned fetch and post flows

7. Developer experience
- add ESLint setup for TypeScript
- add Prettier setup if you think it helps
- add simple workspace scripts at the root for:
  - install validation
  - lint
  - typecheck
  - test
  - format

8. Keep it simple
- prefer small starter files
- prefer comments over fake implementations
- no unnecessary abstractions
- no Docker unless needed for a very small local Postgres note

Implementation preferences:
- Use TypeScript everywhere possible except Terraform files.
- Keep Lambda handlers thin.
- Keep shared logic in packages, but do not over-engineer.
- Use ASCII only.
- Do not create dead code pretending features already exist.

When done:
- summarize the created structure
- call out anything intentionally left as a placeholder
- do not continue into real implementation
```

---

## Notes

- This prompt is optimized for scaffolding only.
- It should give you a clean first commit in a brand new repo.
- If you want, I can also create a second prompt file specifically for the first implementation step after scaffolding, such as `Phase 1: workspace + Terraform baseline`.
