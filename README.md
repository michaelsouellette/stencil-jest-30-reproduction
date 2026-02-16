# Stencil Jest 30 Compatibility Issue Reproduction

This repository demonstrates a compatibility issue between Stencil 4.43.0 and Jest 30.2.0.

## Issue Description

Stencil's documentation claims support for Jest 30+, but the framework hardcodes a version check that rejects Jest 30.x.

**Documentation**: https://stenciljs.com/docs/testing/jest (claims Jest 30+ support)

**Error**: When running `npx nx test my-component`, Stencil throws:

```
Please install supported versions of the Stencil testing dependencies.
The minimum required version for each package is:
  jest: 27.0.0
  @types/jest: 27.0.0

The maximum supported version for each package is:
  jest: 29.x
  @types/jest: 29.x
```

## Reproduction Steps

1. Clone this repository
2. Run `npm install`
3. Run `npx nx test my-component`
4. Observe the Jest version error

## Expected Behavior

Tests should run successfully with Jest 30.2.0, as per Stencil documentation.

## Actual Behavior

Stencil rejects Jest 30.x despite documentation claiming support.

## Environment

- **Stencil**: 4.43.0
- **Jest**: 30.2.0
- **Node**: v20.18.2
- **npm**: 10.8.2

## Files of Interest

- `libs/my-component/stencil.config.ts` - Stencil configuration with testing block
- `libs/my-component/jest.config.js` - Jest config using Stencil preprocessor
- `libs/my-component/src/components/my-button/my-button.spec.ts` - Simple test file

## Root Cause

The version check is hardcoded in `@stencil/core/compiler/stencil.js` in the `validateTesting` function.

## Related Issue

This reproduction is for: https://github.com/ionic-team/stencil/issues/[TO_BE_CREATED]

---

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45"></a>

This project was generated with [Nx](https://nx.dev).
