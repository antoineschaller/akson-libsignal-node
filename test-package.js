#!/usr/bin/env node

/**
 * Test script to verify @akson/libsignal package functionality
 */

console.log('Testing @akson/libsignal package...\n');

try {
  // Test direct import
  const libsignal = require('./index.js');
  
  console.log('✅ Package loaded successfully');
  console.log('Available exports:');
  console.log('  - crypto:', typeof libsignal.crypto);
  console.log('  - curve:', typeof libsignal.curve);
  console.log('  - keyhelper:', typeof libsignal.keyhelper);
  console.log('  - ProtocolAddress:', typeof libsignal.ProtocolAddress);
  console.log('  - SessionBuilder:', typeof libsignal.SessionBuilder);
  console.log('  - SessionCipher:', typeof libsignal.SessionCipher);
  console.log('  - SessionRecord:', typeof libsignal.SessionRecord);
  
  // Test key generation
  console.log('\n📝 Testing key generation...');
  const identityKeyPair = libsignal.keyhelper.generateIdentityKeyPair();
  console.log('✅ Identity key pair generated');
  
  const registrationId = libsignal.keyhelper.generateRegistrationId();
  console.log('✅ Registration ID generated:', registrationId);
  
  const preKey = libsignal.keyhelper.generatePreKey(1);
  console.log('✅ PreKey generated');
  
  const signedPreKey = libsignal.keyhelper.generateSignedPreKey(identityKeyPair, 1);
  console.log('✅ Signed PreKey generated');
  
  console.log('\n🎉 All tests passed! Package is working correctly.\n');
  
} catch (error) {
  console.error('❌ Error testing package:', error.message);
  console.error(error.stack);
  process.exit(1);
}