#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Load Expo SDK compatibility data
async function getExpoCompatibility() {
  try {
    // This would ideally fetch from Expo's API, but for now use static data
    return {
      "52.0.0": {
        "react": "19.0.0",
        "react-native": "0.76.9",
        "react-native-reanimated": "3.16.1",
        "react-native-gesture-handler": "~2.20.2",
        "react-native-safe-area-context": "4.12.0",
        "react-native-screens": "~4.4.0"
      }
    };
  } catch (error) {
    console.error('❌ Failed to fetch Expo compatibility data');
    return {};
  }
}

async function checkCompatibility() {
  const versions = JSON.parse(fs.readFileSync('./versions.json', 'utf8'));
  const expoPkg = JSON.parse(fs.readFileSync('./apps/expo/package.json', 'utf8'));
  
  const compatData = await getExpoCompatibility();
  const targetSdk = versions.expo.sdk;
  
  console.log(`🔍 Checking compatibility with Expo SDK ${targetSdk}...\n`);
  
  if (!compatData[targetSdk]) {
    console.log(`⚠️  No compatibility data for SDK ${targetSdk}`);
    return;
  }
  
  const sdkCompat = compatData[targetSdk];
  let hasIssues = false;
  
  // Check native dependencies
  Object.entries(versions.native_deps).forEach(([pkg, version]) => {
    if (sdkCompat[pkg] && sdkCompat[pkg] !== version) {
      console.log(`❌ ${pkg}: ${version} (expected: ${sdkCompat[pkg]})`);
      hasIssues = true;
    } else if (sdkCompat[pkg]) {
      console.log(`✅ ${pkg}: ${version}`);
    }
  });
  
  // Check core dependencies  
  Object.entries(versions.expo.dependencies).forEach(([pkg, version]) => {
    if (sdkCompat[pkg] && sdkCompat[pkg] !== version) {
      console.log(`❌ ${pkg}: ${version} (expected: ${sdkCompat[pkg]})`);
      hasIssues = true;
    } else if (sdkCompat[pkg]) {
      console.log(`✅ ${pkg}: ${version}`);
    }
  });
  
  if (hasIssues) {
    console.log(`\n❌ Found compatibility issues!`);
    console.log(`💡 Run: node scripts/fix-expo-compat.js`);
    process.exit(1);
  } else {
    console.log(`\n✅ All dependencies compatible with Expo SDK ${targetSdk}!`);
  }
}

// Auto-fix function
async function fixCompatibility() {
  const versions = JSON.parse(fs.readFileSync('./versions.json', 'utf8'));
  const compatData = await getExpoCompatibility();
  const targetSdk = versions.expo.sdk;
  
  if (!compatData[targetSdk]) {
    console.log(`❌ No compatibility data for SDK ${targetSdk}`);
    return;
  }
  
  const sdkCompat = compatData[targetSdk];
  let hasChanges = false;
  
  // Update native_deps
  Object.keys(versions.native_deps).forEach(pkg => {
    if (sdkCompat[pkg] && sdkCompat[pkg] !== versions.native_deps[pkg]) {
      console.log(`🔧 Updating ${pkg}: ${versions.native_deps[pkg]} → ${sdkCompat[pkg]}`);
      versions.native_deps[pkg] = sdkCompat[pkg];
      hasChanges = true;
    }
  });
  
  // Update expo dependencies
  Object.keys(versions.expo.dependencies).forEach(pkg => {
    if (sdkCompat[pkg] && sdkCompat[pkg] !== versions.expo.dependencies[pkg]) {
      console.log(`🔧 Updating ${pkg}: ${versions.expo.dependencies[pkg]} → ${sdkCompat[pkg]}`);
      versions.expo.dependencies[pkg] = sdkCompat[pkg];
      hasChanges = true;
    }
  });
  
  if (hasChanges) {
    fs.writeFileSync('./versions.json', JSON.stringify(versions, null, 2));
    console.log('\n✅ Updated versions.json with Expo-compatible versions');
    console.log('🔄 Run: node scripts/sync-versions.js && pnpm install');
  } else {
    console.log('\n✅ All versions already compatible!');
  }
}

// CLI interface
const command = process.argv[2];

if (command === 'fix') {
  fixCompatibility();
} else {
  checkCompatibility();
}
