# ref-0/plugins's commit messages

Every commit on a branch, and every pull request's title, starts `type(scope): subject`, or `type: subject` for a change across the repo. A merge to main takes its pull request's title as its subject, so main reads the same way. `@ref0/workspace`'s README holds the rule and the types; the root `package.json`'s `"ref0-workspace"."commitScopes"` names the scopes.

| Scope         | Names                                             |
| ------------- | ------------------------------------------------- |
| `ref0`        | `ref0/`, the plugin, and a release that writes it |
| `antigravity` | `antigravity/`                                    |

ref0's release writes most commits here, pushing to main with no pull request. Its subject is `chore(ref0): release <version>`, which ref-0/ref0's `.github/workflows/release.yml` writes.

## Where it's checked

| Where             | How                                                                                                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Each commit       | `.vite-hooks/commit-msg` runs `ref0-workspace commit-message` on the message. The root `prepare` script installs it, as `pnpm install` runs it. git's own merge, autosquash and revert subjects pass. |
| Each pull request | `.github/workflows/title.yml` runs `ref0-workspace commit-message --title` on the title, on `opened`, `edited`, `synchronize` and `reopened`. A title takes none of git's own subjects.               |
| Each release      | Nothing here: ref0's release pushes without a pull request or this repo's hooks. ref-0/ref0's release step writes the subject.                                                                        |
