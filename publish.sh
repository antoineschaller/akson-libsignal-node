#!/bin/bash

# Script to publish @akson/libsignal to npm

echo "Publishing @akson/libsignal to npm..."

# Check if npm user is logged in
npm whoami &> /dev/null
if [ $? -ne 0 ]; then
    echo "Error: You must be logged in to npm to publish."
    echo "Run: npm login"
    exit 1
fi

# Check if the package name is scoped correctly
PACKAGE_NAME=$(node -p "require('./package.json').name")
if [ "$PACKAGE_NAME" != "@akson/libsignal" ]; then
    echo "Error: Package name must be @akson/libsignal"
    exit 1
fi

# Run npm publish with public access
npm publish --access public

if [ $? -eq 0 ]; then
    echo "Successfully published @akson/libsignal!"
    echo "You can now use it in your project with: npm install @akson/libsignal"
else
    echo "Failed to publish package."
    exit 1
fi