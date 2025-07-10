# Publishing @akson/libsignal to NPM

This package is a fork of libsignal-node that's published to npm to solve Docker build issues with @whiskeysockets/baileys.

## Prerequisites

1. **NPM Account**: You need to be logged in to npm with an account that has access to the @akson scope.
   ```bash
   npm login
   ```

2. **Akson Scope Access**: Make sure your npm account has permission to publish under the @akson scope.

## Publishing Steps

1. **Navigate to the package directory**:
   ```bash
   cd akson-libsignal-node
   ```

2. **Verify package.json**:
   - Ensure the package name is `@akson/libsignal`
   - Check the version number (increment if needed)

3. **Publish the package**:
   ```bash
   npm publish --access public
   ```

   Or use the provided script:
   ```bash
   ./publish.sh
   ```

## After Publishing

Once the package is published, you can use it in your projects:

```bash
npm install @akson/libsignal
```

## Solving the Docker Build Issue

The main issue is that @whiskeysockets/baileys depends on `libsignal` from a GitHub repository, which causes Docker builds to fail. 

### Option 1: Fork @whiskeysockets/baileys

1. Fork @whiskeysockets/baileys
2. Update its package.json to use `@akson/libsignal` instead of the GitHub dependency
3. Publish as `@akson/baileys`
4. Update your project to use `@akson/baileys`

### Option 2: Use npm aliases (Recommended)

In your project's package.json, add an override or alias:

```json
{
  "overrides": {
    "libsignal": "@akson/libsignal@2.0.1"
  }
}
```

Or if using npm < 8.3:

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "^6.7.18",
    "libsignal": "npm:@akson/libsignal@2.0.1"
  }
}
```

### Option 3: Patch the dependency

Use `patch-package` to modify @whiskeysockets/baileys after installation:

```bash
npm install patch-package
```

Then modify node_modules/@whiskeysockets/baileys/package.json to use @akson/libsignal and create a patch.

## Verification

After implementing one of the solutions above, your Docker build should work properly as all dependencies will be available from the npm registry.