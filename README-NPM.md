# @akson/libsignal

This is an Akson fork of the libsignal-node package, published to npm for easier dependency management in Docker builds.

## Installation

```bash
npm install @akson/libsignal
```

## Usage

```javascript
const libsignal = require('@akson/libsignal');

// Use libsignal functions as documented in the original repository
```

## Original Repository

This is a fork of [ForstaLabs/libsignal-node](https://github.com/ForstaLabs/libsignal-node), which is itself based on Signal's libsignal-protocol-javascript.

## License

GPL-3.0 (inherited from the original project)

## Why this fork?

This fork was created to solve Docker build issues where the original libsignal dependency was not available in the npm registry, causing build failures in containerized environments.