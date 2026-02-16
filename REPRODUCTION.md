# Detailed Reproduction Steps

## Prerequisites

- Node.js v20+ (tested with v20.18.2)
- npm 10+ (tested with 10.8.2)

## Step-by-Step Reproduction

### 1. Clone and Install

```bash
git clone <REPO_URL>
cd stencil-reproduction
npm install
```

### 2. Verify Versions

```bash
npm list @stencil/core jest @types/jest
```

Should show:
- `@stencil/core@4.43.0`
- `jest@30.2.0`
- `@types/jest@30.0.0`

### 3. Run Tests

```bash
npx nx test my-component
```

### 4. Observe Error

You will see:

```
[ ERROR ]  Please install supported versions of dev dependencies with either npm or yarn.
           npm install --save-dev @types/jest@29 jest@29 jest-cli@29
```

## What's Expected

According to Stencil's official documentation at https://stenciljs.com/docs/testing/jest, Jest 30+ should be supported.

The documentation states:

> "Stencil's testing capabilities are built using Jest and Puppeteer. Stencil provides an API on top of them, making it easier to test your components."

And in the installation section, it mentions support for Jest 30+.

## What Actually Happens

Stencil 4.43.0 has a hardcoded version check that only allows Jest 27.x - 29.x, rejecting Jest 30.x despite the documentation.

## Root Cause

The version validation happens in `@stencil/core/compiler/stencil.js` in the `validateTesting` function. The code explicitly checks:

```javascript
const JEST_MAX_VERSION = '29';
```

This conflicts with the documentation claiming Jest 30+ support.

## Configuration Details

### stencil.config.ts

```typescript
import { Config } from '@stencil/core';

export const config: Config = {
  namespace: 'my-component',
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
    },
    {
      type: 'www',
      serviceWorker: null,
    },
  ],
  testing: {
    browserHeadless: 'shell',
  },
};
```

### jest.config.js

```javascript
module.exports = {
  displayName: 'my-component',
  preset: '../../jest.preset.js',
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.(ts|tsx|js|jsx)$': '@stencil/core/testing/jest-preprocessor',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  coverageDirectory: '../../coverage/libs/my-component',
};
```

## Impact

This prevents users from:
1. Using Jest 30 features in their test suites
2. Keeping Jest up to date for security patches
3. Using monorepos that have already migrated to Jest 30
4. Following the official Stencil documentation

## Workaround

The only workaround is to downgrade Jest to 29.x, which may:
- Conflict with other dependencies requiring Jest 30
- Prevent using new Jest features
- Create security vulnerabilities from outdated dependencies

## Suggested Fix

1. Update the hardcoded version check in `validateTesting` to allow Jest 30.x
2. Update documentation if Jest 30 is truly unsupported (remove misleading claims)
3. Add proper Jest 30 compatibility testing to Stencil's CI pipeline
