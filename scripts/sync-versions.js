#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Load central versions
const versions = JSON.parse(fs.readFileSync('./versions.json', 'utf8'));

// Helper to update package.json
function updatePackageJson(filePath, updates) {
  if (!fs.existsSync(filePath)) return;
  
  const pkg = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let hasChanges = false;

  // Update dependencies
  ['dependencies', 'devDependencies', 'peerDependencies'].forEach(depType => {
    if (pkg[depType] && updates[depType]) {
      Object.keys(updates[depType]).forEach(dep => {
        if (pkg[depType][dep] && pkg[depType][dep] !== updates[depType][dep]) {
          console.log(`📦 ${path.basename(path.dirname(filePath))}: ${dep} ${pkg[depType][dep]} → ${updates[depType][dep]}`);
          pkg[depType][dep] = updates[depType][dep];
          hasChanges = true;
        }
      });
    }
  });

  if (hasChanges) {
    fs.writeFileSync(filePath, JSON.stringify(pkg, null, 2) + '\n');
  }
}

// Flatten all versions for easy lookup
const allVersions = {
  ...versions.expo.dependencies,
  ...versions.navigation,
  ...versions.native_deps,
  ...versions.redux,
  ...versions.dev
};

// Apps that need native dependencies
const nativeApps = ['apps/expo'];
const webApps = ['apps/next'];
const packages = ['packages/app', 'packages/navigation', 'packages/state', 'packages/ui', 'packages/utils'];

// Update native apps (gets all native deps)
nativeApps.forEach(app => {
  const updates = {
    dependencies: {
      ...versions.expo.dependencies,
      ...versions.native_deps,
      ...versions.navigation,
      ...versions.redux
    },
    devDependencies: versions.dev
  };
  updatePackageJson(`${app}/package.json`, updates);
});

// Update web apps (no native deps except those that work on web)
webApps.forEach(app => {
  const webCompatibleNativeDeps = {
    'react-native-gesture-handler': versions.native_deps['react-native-gesture-handler'],
    'react-native-reanimated': versions.native_deps['react-native-reanimated'],
    'react-native-safe-area-context': versions.native_deps['react-native-safe-area-context'],
    'react-native-screens': versions.native_deps['react-native-screens']
  };
  
  const updates = {
    dependencies: {
      ...versions.expo.dependencies,
      ...webCompatibleNativeDeps,
      ...versions.navigation
    },
    devDependencies: versions.dev
  };
  updatePackageJson(`${app}/package.json`, updates);
});

// Update packages (minimal dependencies)
packages.forEach(pkg => {
  const updates = {
    dependencies: {
      // Only add what's actually needed per package
    },
    devDependencies: {
      typescript: versions.dev.typescript
    }
  };
  updatePackageJson(`${pkg}/package.json`, updates);
});

console.log('✅ Version sync complete!');
console.log('🔄 Run: yarn install');
