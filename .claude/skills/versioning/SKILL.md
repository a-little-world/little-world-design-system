---
name: versioning
description: 'Version packages and write changelogs in the little-world-design-system monorepo with Changesets, and keep the `chore: version packages` commit last on the branch (moving later changes before it and redoing the changelogs). Use when asked to version, bump, release or write changelogs, or when committing on a branch that already has a version commit.'
---

# Versioning (Changesets)

## Hard rules

1. **Package scripts only.** Versions and changelogs come from `pnpm changeset` / `pnpm version-packages`. Never hand-edit `CHANGELOG.md` or a `version` field in `package.json`. Only exception: a changeset's `.md` file (the interactive CLI needs a TTY, see step 1).
2. **Version commit is always the LAST commit on the branch.** It holds only the output of `pnpm version-packages` (CHANGELOG.md + package.json bumps), message `chore: version packages`. Code commits never contain changelog or version changes.
3. **Changes after versioning go before it.** If anything is committed after the version commit, move it before the version commit and regenerate the versions/changelogs (see "Redo versioning").
4. Never push unless the user explicitly says so.

Before finishing any work on a branch, check: `git log -1 --format=%s` must be `chore: version packages` if the branch has one.

## Bump types (semver)

- **patch**: bug fixes, docs, perf, internal refactors
- **minor**: new components, new features/props on components, new utilities, new design tokens
- **major**: breaking component API changes, removed components/features, token changes that break consumers

## Version packages

Working tree must be clean except for changeset files (stash unrelated changes).

1. **Create changesets**, one per changelog entry. `pnpm changeset` is interactive and fails without a TTY, so use:
   ```bash
   pnpm changeset --empty
   ```
   It prints the path of a new `.changeset/<name>.md` with empty frontmatter. Fill it in:
   ```md
   ---
   "@a-little-world/little-world-design-system": patch
   "@a-little-world/little-world-design-system-core": minor
   ---

   Add `disabled` to `AccordionItemProps`.
   ```
   - List only packages whose code the entry is about. Dependents get "Updated dependencies" entries and bumps automatically; don't write those.
   - Summary: user-facing, one bullet's worth, component name first where it fits, match the style of existing `CHANGELOG.md` entries.
2. **Preview**: `pnpm version-packages:preview`. Check packages and target versions.
3. **Apply**: `pnpm version-packages`. Consumes the changesets, bumps package.json, writes CHANGELOG.md.
4. **Review** `git diff`, then commit everything it produced:
   ```bash
   git add packages/*/CHANGELOG.md packages/*/package.json .changeset
   git commit -m "chore: version packages"
   ```

## Redo versioning (commits after the version commit, or changelog needs changes)

Changesets are consumed by the version commit and never committed on their own, so redoing means: drop the version commit, recreate its changesets plus new ones, version again. This yields one bump per package for the whole branch instead of stacking a second bump.

1. Commit the new code changes normally (code only, no changelog edits).
2. Find the version commit and save its changelog diff:
   ```bash
   VERSION_COMMIT=$(git log --format=%H --grep='^chore: version packages$' main..HEAD | head -1)
   git show "$VERSION_COMMIT" -- 'packages/*/CHANGELOG.md' > "$TMPDIR/old-changelog.diff"
   ```
3. Drop it, replaying everything after it onto its parent:
   ```bash
   git rebase --onto "$VERSION_COMMIT^" "$VERSION_COMMIT"
   ```
4. Recreate one changeset per bullet in `old-changelog.diff` (step 1 of "Version packages"): same packages, bump type from the section heading (`### Minor Changes` → minor, etc.), same text. Skip "Updated dependencies" bullets. Merge bullets that appear identically in several packages into one changeset listing those packages.
5. Add changesets for the new changes. If a new change corrects an existing entry, edit that changeset instead of adding one.
6. Run steps 2–4 of "Version packages". Compare the new CHANGELOG diff against `old-changelog.diff`: every old entry must still be there (unless intentionally changed).
7. Verify `git log -1 --format=%s` is `chore: version packages`.

## Publishing

Merging a PR with version bumps into `main` triggers the GitHub Action that publishes the packages. Nothing to run locally.
