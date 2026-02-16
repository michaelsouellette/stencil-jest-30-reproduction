# Stencil Jest 30 Reproduction Repository

## Summary

Created a minimal Nx monorepo that demonstrates the incompatibility between Stencil 4.43.0 and Jest 30.2.0.

**Repository Location**: `~/Develop/Personal/stencil-reproduction`

## What's Included

### Project Structure

```
stencil-reproduction/
├── libs/
│   └── my-component/
│       ├── src/
│       │   └── components/
│       │       └── my-button/
│       │           ├── my-button.tsx          # Simple Stencil component
│       │           ├── my-button.css          # Component styles
│       │           └── my-button.spec.ts      # Jest tests
│       ├── stencil.config.ts                  # Stencil config with testing block
│       ├── jest.config.js                     # Jest config using Stencil preprocessor
│       ├── tsconfig.json                      # TypeScript config
│       └── project.json                       # Nx project config
├── README.md                                   # Issue description and reproduction steps
├── REPRODUCTION.md                             # Detailed reproduction guide
└── package.json                                # Dependencies with Jest 30 & Stencil 4.43.0
```

### Key Files

1. **README.md** - Formatted issue description ready for GitHub
2. **REPRODUCTION.md** - Detailed step-by-step reproduction guide
3. **libs/my-component/** - Minimal Stencil component with tests
4. **package.json** - Specifies exact versions (Stencil 4.43.0, Jest 30.2.0)

## How to Use

### Run the Reproduction

```bash
cd ~/Develop/Personal/stencil-reproduction
npm test
```

You'll see the error:

```
[ ERROR ]  Please install supported versions of dev dependencies with either npm or yarn.
           npm install --save-dev @types/jest@29 jest@29 jest-cli@29
```

### Push to GitHub

To create a public repository for the Stencil issue:

```bash
cd ~/Develop/Personal/stencil-reproduction

# Create a new repository on GitHub (via web or gh CLI)
gh repo create stencil-jest-30-reproduction --public --source=. --remote=origin

# Push the code
git push -u origin main
```

Then use the repository URL in the Stencil GitHub issue.

## What Gets Tested

The reproduction includes:
- ✅ Stencil 4.43.0 (latest version claiming Jest 30+ support)
- ✅ Jest 30.2.0 (latest Jest version)
- ✅ Proper Stencil configuration with `testing` block
- ✅ Proper Jest configuration using Stencil's preprocessor
- ✅ Simple component with shadow DOM and props
- ✅ Basic unit tests using `newSpecPage`

## Expected vs Actual Behavior

### Expected (per Stencil docs)

Tests should run successfully with Jest 30.2.0 since the documentation at https://stenciljs.com/docs/testing/jest claims Jest 30+ support.

### Actual

Stencil throws a version error and refuses to run tests, demanding Jest 29.x or lower.

## Root Cause

Hardcoded version check in `@stencil/core/compiler/stencil.js`:

```javascript
const JEST_MAX_VERSION = '29';
```

This directly contradicts the documentation claiming Jest 30+ support.

## No Sensitive Information

This reproduction contains:
- ✅ Generic Nx workspace setup
- ✅ Minimal Stencil component (no business logic)
- ✅ Standard configuration files
- ❌ No Homefield-specific code
- ❌ No proprietary logic
- ❌ No sensitive credentials or data

## Next Steps

1. **Optional**: Create a public GitHub repository
2. Submit issue to https://github.com/ionic-team/stencil/issues
3. Reference this reproduction repository in the issue
4. Include the content from `docs/stencil-jest-30-issue.md` in the Homefield repo as the issue description

## Issue Template (Ready to Submit)

Copy the contents of `README.md` from this repo and paste into the Stencil GitHub issue form. Update the "Related Issue" section with the actual issue number once created.

---

**Repository Created**: February 16, 2025  
**Git History**: 2 commits with clean history  
**Ready to Share**: ✅ Yes - no sensitive information
