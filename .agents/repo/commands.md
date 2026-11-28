# ref-0/plugins's commands

What the shared skills read for how to check and test `ref-0/plugins`. Run everything from the root.

## Install

pnpm runs the root, `pnpm install --frozen-lockfile`, which installs the pre-push hook. Its `pnpm-lock.yaml` is written at adoption, once `@ref0/workspace`'s version is real.

## Pre-push set

None: ref0 writes this repo's files, and ref0's pre-push set checks what writes them. Change them in ref0, not here. The pre-push hook runs only its guard, which refuses a force-push or delete of `main`, `deploy/*` or `release/*`. There's no pre-commit hook: a format pass would drift from ref0's generator.

1. Format and lint: none.
2. Types: none.
3. Type coverage: none.
4. Docs budget: none.
5. The changed tests: none.
6. Lint and size tests: none.
