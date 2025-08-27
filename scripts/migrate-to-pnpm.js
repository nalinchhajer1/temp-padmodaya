#!/usr/bin/env node

const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔄 Migrating from Yarn to PNPM...\n');

try {
  // Step 1: Clean up Yarn files
  console.log('1️⃣ Cleaning up Yarn files...');
  execSync('rm -rf node_modules yarn.lock');
  execSync('find . -name "node_modules" -type d -prune -exec rm -rf {} + 2>/dev/null || true');
  
  // Step 2: Restore PNPM configuration
  console.log('2️⃣ Restoring PNPM configuration...');
  if (fs.existsSync('.migration-backup/pnpm/pnpm-workspace.yaml')) {
    execSync('cp .migration-backup/pnpm/pnpm-workspace.yaml .');
  }
  if (fs.existsSync('.migration-backup/pnpm/.npmrc')) {
    execSync('cp .migration-backup/pnpm/.npmrc .');
  }
  
  // Step 3: Update package.json
  console.log('3️⃣ Updating package.json...');
  const pkg = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
  pkg.packageManager = 'pnpm@9.15.0';
  
  // Update scripts
  pkg.scripts.native = pkg.scripts.native.replace('yarn', 'pnpm');
  pkg.scripts.web = pkg.scripts.web.replace('yarn', 'pnpm');
  pkg.scripts['build:web'] = pkg.scripts['build:web'].replace('yarn', 'pnpm');
  pkg.scripts.android = pkg.scripts.android.replace('yarn', 'pnpm');
  pkg.scripts.ios = pkg.scripts.ios.replace('yarn', 'pnpm');
  pkg.scripts['deps:sync'] = pkg.scripts['deps:sync'].replace('yarn install', 'pnpm install');
  pkg.scripts['deps:update'] = pkg.scripts['deps:update'].replace('yarn upgrade', 'pnpm update');
  
  fs.writeFileSync('./package.json', JSON.stringify(pkg, null, 2) + '\n');
  
  // Step 4: Update package dependencies to use link: syntax
  console.log('4️⃣ Updating workspace dependencies...');
  
  const updateDeps = (pkgPath, relativePath = '') => {
    if (!fs.existsSync(pkgPath)) return;
    
    const pkgJson = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    let updated = false;
    
    ['dependencies', 'devDependencies'].forEach(depType => {
      if (pkgJson[depType]) {
        ['app', 'navigation', 'state', 'ui', 'utils', 'firebase-config'].forEach(pkg => {
          if (pkgJson[depType][pkg] === '*') {
            pkgJson[depType][pkg] = `link:${relativePath}../packages/${pkg === 'firebase-config' ? 'firebase' : pkg}`;
            updated = true;
          }
        });
      }
    });
    
    if (updated) {
      fs.writeFileSync(pkgPath, JSON.stringify(pkgJson, null, 2) + '\n');
    }
  };
  
  // Update app packages
  updateDeps('./apps/expo/package.json', '../../packages/');
  updateDeps('./apps/next/package.json', '../../packages/');
  
  // Update workspace packages
  updateDeps('./packages/app/package.json', '../');
  updateDeps('./packages/navigation/package.json', '../');
  updateDeps('./packages/ui/package.json', '../');
  
  // Step 5: Install PNPM and dependencies
  console.log('5️⃣ Installing PNPM and dependencies...');
  try {
    execSync('npm install -g pnpm', { stdio: 'inherit' });
  } catch (err) {
    console.warn('⚠️ PNPM might already be installed');
  }
  
  execSync('pnpm install', { stdio: 'inherit' });
  
  console.log('\n✅ Migration to PNPM complete!');
  console.log('🚀 You can now use:');
  console.log('   pnpm web    # Start web app');
  console.log('   pnpm native # Start native app');
  
} catch (error) {
  console.error('❌ Migration failed:', error.message);
  console.log('\n🔄 To revert back to Yarn:');
  console.log('   rm -rf node_modules pnpm-lock.yaml .npmrc pnpm-workspace.yaml');
  console.log('   git checkout package.json apps/*/package.json packages/*/package.json');
  console.log('   yarn install');
  process.exit(1);
}
