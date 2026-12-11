# Little World Design System

A monorepo containing the Little World design system packages.

## Packages

- **`@a-little-world/little-world-design-system-core`** - Core design tokens and utilities
- **`@a-little-world/little-world-design-system`** - Web components and Storybook
- **`@a-little-world/little-world-design-system-native`** - React Native components

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm 9.0.0+

### Installation

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build
```

### Development

```bash
# Start development mode for all packages
pnpm dev

# Build specific package
pnpm build:core
# or
pnpm --filter @a-little-world/little-world-design-system-core build

# Run tests
pnpm test
```

### Running Storybook

```bash
# Web Storybook (port 6006)
pnpm storybook:web

# Native Storybook
pnpm storybook:native

# Build web Storybook for production
pnpm storybook:web:build
```

### Running Native App

The native testApp is an Expo React Native application that allows you to test the native components in a real mobile environment.

#### Prerequisites

- [Expo CLI](https://docs.expo.dev/get-started/installation/) installed globally
- [Expo Go](https://expo.dev/client) app installed on your mobile device
- iOS Simulator (for iOS testing) or Android Emulator (for Android testing)

#### Setup and Testing

```bash
# Build core and native packages, create tarballs, and install in testApp
pnpm native:setup

# Setup and start the Expo development test app
pnpm native:setup

# Start the test app only (without setup)
pnpm native:start

# Or run Storybook for native components
pnpm storybook:native
```

#### What the setup script does:

1. **Builds core package** - Compiles design tokens and utilities
2. **Builds native package** - Compiles React Native components
3. **Creates tarballs** - Packages both libraries for local installation
4. **Installs in testApp** - Installs the local packages in the Expo test app

#### Testing Workflow

1. **Make changes** to core or native packages
2. **Run setup and start app** - `pnpm native:setup-and-start` (rebuilds and reinstalls)
3. **Test on device** - Scan QR code with Expo Go app
4. **Hot reload** - Changes will automatically reload in the app

#### Troubleshooting

- **Clear cache**: Use `pnpm exec expo start -c` to clear Expo cache
- **Reset testApp**: Delete `packages/native/testApp/node_modules` and run setup again
- **Version conflicts**: The setup script uses wildcards to automatically find the latest tarball versions

### Versioning and Releases

This monorepo uses [Changesets](https://github.com/changesets/changesets) for version management and automated releases. Changesets allows you to manage versioning for multiple packages independently while maintaining a cohesive release process.

## Understanding Changesets

Changesets work by creating a "changeset" file that describes what changes you've made and how they should be versioned.

## Creating Changesets

### 1. Create a Changeset

After making changes to any package, create a changeset:

```bash
pnpm changeset
```

This will:

- Show you which packages have been modified
- Ask you to select which packages the changes affect
- Ask you to choose the type of version bump (patch, minor, major)
- Ask you to write a description of the changes

### 2. Version Bump Types

Choose the appropriate version bump based on the [Semantic Versioning](https://semver.org/) specification:

- **Patch** (`0.0.x`): Bug fixes and minor changes that don't break existing functionality
- **Minor** (`0.x.0`): New features added in a backward-compatible manner
- **Major** (`x.0.0`): Breaking changes that require consumers to update their code

### Examples of Changeset Types:

**Patch (0.0.x):**

- Bug fixes
- Documentation updates
- Performance improvements
- Internal refactoring

**Minor (0.x.0):**

- New components added
- New features to existing components
- New utilities or helpers
- New design tokens

**Major (x.0.0):**

- Breaking changes to component APIs
- Removed components or features
- Changes to design tokens that break existing implementations
- Major architectural changes

## Managing Releases

### 1. Version Packages

When you're ready to create a release, version the packages:

```bash
pnpm version-packages
```

This will:

- Read all changeset files
- Determine the new version for each package
- Update package.json files
- Generate a CHANGELOG.md for each package
- Remove the consumed changeset files

### Preview Versions Before Release

Before pushing to GitHub, you can preview what versions will be created:

```bash
# Preview what versions will be created (doesn't apply changes)
pnpm version-packages:preview
```

This will show you:

- Which packages will be versioned
- What the new versions will be
- Which changeset files each bump comes from

**Workflow for Safe Releases:**

```bash
# 1. Create changesets
pnpm changeset

# 2. If versions look correct, apply them
pnpm version-packages

# 3. Review the changes
git diff

# 4. Commit and push (triggers automated release)
git add .
git commit -m "chore: version packages"
git push origin branch-name
```

### 2. Review and Commit

After running `version-packages`:

1. Review the generated changes
2. Commit the version bumps and changelog updates
3. Push to your branch

### 3. Publish Packages

The GitHub Action workflow automatically handles publishing when you merge your PR into the `main` branch with version updates.
No manual publishing is required.

## Individual Package Releases

You can release individual packages by creating changesets that only affect specific packages:

### Release Only Core Package

```bash
# Create changeset for core only
pnpm changeset
# Select only @a-little-world/little-world-design-system-core
# Choose version bump type
# Write description

# Version and release
pnpm version-packages
```

### Release Only Native Package

```bash
# Create changeset for native only
pnpm changeset
# Select only @a-little-world/little-world-design-system-native
# Choose version bump type
# Write description

# Version and release
pnpm version-packages
```

## Manual Publishing (only use in last resort 🚨)

### ⚠️ Critical: Always Build and Publish from Root

**IMPORTANT: Never build or publish from individual package directories!**
**The automated GitHub workflow handles publishing correctly from the root. Only use manual publishing as a last resort.**

This monorepo uses pnpm workspaces with `workspace:*` dependencies. If you build or publish from inside a package directory, the workspace dependencies won't be resolved properly, causing installation errors in consuming applications.

✅ **Correct (from root of monorepo):**

```bash
# Build packages
pnpm build:core
pnpm build:web
pnpm build:native

# Publish packages (if needed manually)
pnpm --filter=@a-little-world/little-world-design-system-core publish
pnpm --filter=@a-little-world/little-world-design-system publish
pnpm --filter=@a-little-world/little-world-design-system-native publish
```

❌ **Incorrect (from package directories):**

```bash
cd packages/web
pnpm run build
pnpm publish  # This will break workspace dependencies!
```

## Package Publishing Configuration

### Core Package

- **Registry**: GitHub Packages (`@a-little-world/little-world-design-system-core`)
- **Access**: Private
- **Publish Config**: Configured in `packages/core/package.json`

### Web Package

- **Registry**: GitHub Packages (`@a-little-world/little-world-design-system`)
- **Access**: Private
- **Publish Config**: Configured in `packages/web/package.json`

### Native Package

- **Registry**: GitHub Packages (`@a-little-world/little-world-design-system-native`)
- **Access**: Private
- **Publish Config**: Configured in `packages/native/package.json`

## Workflow Examples

### Example 1: Bug Fix Release

```bash
# 1. Make your bug fix changes
# 2. Create changeset
pnpm changeset
# Select affected packages
# Choose "patch" version bump
# Write: "Fix button hover state not working in Safari"

# 3. Commit changes and changeset
git add .
git commit -m "fix: button hover state in Safari"

# 4. Push to main (triggers automated release)
git push origin main
```

### Example 2: New Feature Release

```bash
# 1. Add new component
# 2. Create changeset
pnpm changeset
# Select affected packages
# Choose "minor" version bump
# Write: "Add new Card component with variants"

# 3. Commit changes and changeset
git add .
git commit -m "feat: add new Card component"

# 4. Push to main (triggers automated release)
git push origin main
```

### Example 3: Breaking Change Release

```bash
# 1. Make breaking changes
# 2. Create changeset
pnpm changeset
# Select affected packages
# Choose "major" version bump
# Write: "BREAKING: Button component API changed, onClick now required"

# 3. Commit changes and changeset
git add .
git commit -m "feat!: breaking change to Button API"

# 4. Push to main (triggers automated release)
git push origin main
```

## Best Practices

1. **Create changesets immediately** after making changes, not at the end of development
2. **Be descriptive** in your changeset messages - they become your changelog
3. **Use conventional commits** for your git commits to maintain consistency
4. **Test thoroughly** before creating a release
5. **Review generated changelogs** before publishing
6. **Use semantic versioning** correctly to help consumers understand the impact of updates

## Troubleshooting

### Changeset Not Detecting Changes

If changesets aren't detecting your changes:

1. Make sure you've committed your changes to git
2. Check that you're in the correct directory
3. Verify the package.json files are properly configured

### Version Conflicts

If you encounter version conflicts:

1. Check for existing changeset files
2. Ensure all changesets are committed
3. Run `pnpm clean` and rebuild if necessary

### Publishing Issues

If publishing fails:

1. Check your pnpm authentication
2. Verify package.json publishConfig settings
3. Ensure you have the correct permissions for the registry

## Package Dependencies

- **Core** has no internal dependencies
- **Web** depends on **Core**
- **Native** depends on **Core**

## Build System

This monorepo uses [Turborepo](https://turbo.build/repo) for build orchestration. The build pipeline ensures dependencies are built in the correct order.

## Workspace Configuration

The workspace is configured using pnpm workspaces with the following structure:

```
packages/
├── core/          # Core design tokens
├── web/           # Web components
└── native/        # React Native components
```

## Development Workflow

### Working on Local Packages

When making changes to packages:

1. Keep a terminal window running with the watch command:

   ```bash
   # For core
   pnpm --filter @a-little-world/little-world-design-system-core watch

   # For web
   pnpm --filter @a-little-world/little-world-design-system watch
   ```

2. Restart the Storybook server after making significant changes to ensure they're picked up.

### Local Development (inside this monorepo)

The monorepo uses pnpm workspaces with `workspace:*` references, which automatically handles local package dependencies. No manual linking or file references are needed between `packages/core`, `packages/web`, and `packages/native`.

When you make changes to the core package, dependent packages will automatically use the updated version after rebuilding.

### Linking to external consuming apps

External apps (for example `little-world-frontend`) cannot use `workspace:*`. Instead, install a **packed tarball** from `prebuild/` — the same approach used for LiveKit in that repo.

Expected folder layout:

```
LittleWorld/
├── little-world-design-system/    ← this repo
└── little-world-frontend/         ← consuming app
    └── prebuild/                  ← local .tgz files live here
```

---

#### Link `little-world-frontend` (web)

**Step 1 — build and copy tarball** (run in `little-world-design-system`):

```bash
pnpm link:pack:frontend
```

This single command:
- builds core + web
- creates tarballs in `local-packages/`
- **copies** `a-little-world-little-world-design-system.tgz` into `../little-world-frontend/prebuild/`

You do **not** copy files manually when using `link:pack:frontend`.

**Step 2 — set dependency** (in `little-world-frontend/package.json`):

```json
"@a-little-world/little-world-design-system": "file:prebuild/a-little-world-little-world-design-system.tgz"
```

**Step 3 — install** (run in `little-world-frontend`):

```bash
pnpm install
```

**When you change the design system**, repeat all three steps (or at minimum steps 1 and 3).

---

#### `pnpm link:pack` vs `pnpm link:pack:frontend`

| Command | What it does |
|---------|----------------|
| `pnpm link:pack:frontend` | Build + pack + **copy to `little-world-frontend/prebuild/`** ← use this |
| `pnpm link:pack` | Build + pack into `local-packages/` only — **does not copy to prebuild** |

If you ran `pnpm link:pack` and saw a `file:../little-world-design-system/local-packages/...` path, that is the low-level output. For frontend, use `link:pack:frontend` instead.

---

#### Manual copy (other consuming apps)

If your app is not `little-world-frontend`, or it lives elsewhere:

```bash
# In little-world-design-system
pnpm link:pack

# Copy the web tarball into your app's prebuild/ folder
cp local-packages/a-little-world-little-world-design-system.tgz /path/to/your-app/prebuild/
```

Then in your app's `package.json`:

```json
"@a-little-world/little-world-design-system": "file:prebuild/a-little-world-little-world-design-system.tgz"
```

And run `pnpm install` from your app root.

Custom consumer path (from `little-world-design-system`):

```bash
node scripts/link-pack.mjs web --consumer-dir ../your-other-app
```

---

#### Native / Expo consumer

```bash
pnpm native:setup
```

Builds core + native, copies tarballs into `packages/native/testApp`, and runs `pnpm install` there.

For an external native app, use `pnpm link:pack:native` and copy both tarballs from `local-packages/` into that app's `prebuild/`:

```json
"@a-little-world/little-world-design-system-core": "file:prebuild/a-little-world-little-world-design-system-core.tgz",
"@a-little-world/little-world-design-system-native": "file:prebuild/a-little-world-little-world-design-system-native.tgz"
```

---

#### Available scripts

| Script | What it packs |
|--------|----------------|
| `pnpm link:pack:frontend` | core + web → copies **web** tarball to `../little-world-frontend/prebuild/` |
| `pnpm link:pack` | core + web → `local-packages/` only |
| `pnpm link:pack:native` | core + native → `local-packages/` |
| `pnpm link:pack:all` | core + web + native → `local-packages/` |
| `pnpm native:setup` | core + native → `packages/native/testApp` + install |

---

#### Iteration workflow

1. Make changes in the design system
2. `pnpm link:pack:frontend` (from design system repo)
3. `pnpm install` (from consuming app)
4. Restart the consuming app's dev server if needed

Optional — keep watch running in the design system while developing:

```bash
pnpm --filter @a-little-world/little-world-design-system-core watch
pnpm --filter @a-little-world/little-world-design-system watch
```

Repack when you want the consumer to pick up changes.

---

#### Alternative: add the consumer to this workspace

If the consuming app can live in the same pnpm workspace, add it to `pnpm-workspace.yaml`:

```yaml
packages:
  - 'packages/*'
  - '!packages/*/testApp'
  - '../little-world-frontend'
```

Then use `"@a-little-world/little-world-design-system": "workspace:*"` in the consumer. This gives the best day-to-day DX but requires a shared repo layout.

---

#### Troubleshooting

- **Install errors mentioning `workspace:*`** — use packed tarballs, not a symlink to source
- **Stale types or components** — re-run `link:pack:frontend` and `pnpm install` in the consumer
- **`tarball data ... (null) seems to be corrupted`** — the path in `package.json` does not point to a file that exists. Use `file:prebuild/...` and run `link:pack:frontend` first
- **Native module resolution issues** — prefer tarballs over `link:` symlinks
- **Duplicate React** — align React/styled-components versions with the design system's peer dependencies

Tarballs in `local-packages/*.tgz` are gitignored. The `prebuild/` tarball in the consumer can be committed (same as LiveKit tarballs there).

## Getting started

### 1. Installing the package and peer dependencies

The design system is currently private to Little World. Make sure to be able to authenticate to Github via SSH and have access to "@a-little-world/little-world-design-system".

`pnpm add "@a-little-world/little-world-design-system"`

### 2. Using components

Currently available react components are [listed here](https://a-little-world.github.io/little-world-design-system/?path=/docs/components-switch--docs). Individual documentation for each is listed on its own page.

Ensure that you have the required fonts available by including them in your html file like so:

```
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Signika+Negative:wght@300;600;700&family=Work+Sans:wght@700&display=swap"
  rel="stylesheet"
/>
```

## Contributing

Check [contribution guidelines](CONTRIBUTING.md).
