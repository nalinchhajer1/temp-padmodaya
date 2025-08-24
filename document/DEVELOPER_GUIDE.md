# 📚 Developer Guide - Padmodaya Solito Monorepo

Welcome to the Padmodaya project! This guide will help you understand the codebase architecture and development workflow.

## 🏗️ Architecture Overview

This is a **Solito monorepo** that enables code sharing between web and native applications using:
- **Package Manager**: PNPM with workspace support
- **Web**: Next.js 15 with React 19
- **Native**: Expo SDK 52 with React Native 0.76.9
- **State Management**: Redux Toolkit + Redux Saga + Redux Persist
- **Navigation**: React Navigation 7 (native) + Solito (web)
- **Styling**: React Native styling (shared) + platform-specific overrides

## 📁 Project Structure

```
padmodaya/
├── apps/
│   ├── expo/           # Native mobile app (iOS/Android)
│   └── next/           # Web app (Next.js)
├── packages/
│   ├── app/            # Main app provider & navigation setup
│   ├── navigation/     # Screen components & navigation logic
│   ├── state/          # Redux store, actions, reducers, sagas
│   ├── ui/             # Shared UI components & themes
│   ├── utils/          # Shared utilities & helpers
│   └── firebase/       # Firebase configuration
├── scripts/            # Development scripts
├── versions.json       # Central dependency management
└── pnpm-workspace.yaml # PNPM workspace configuration
```

## 📦 Available Packages

### `packages/app` - Core App Setup
- **Purpose**: Main app provider with Redux, persistence, language context
- **Key Files**:
  - `provider/index.tsx` - Root app provider
  - `provider/navigation/` - Platform-specific navigation setup
- **Dependencies**: Redux, navigation, state management

### `packages/navigation` - Navigation & Screens
- **Purpose**: All screen components and navigation configuration
- **Key Files**:
  - `src/screens.tsx` - Tab navigation setup
  - `src/navigators.tsx` - Stack navigation setup  
  - `src/components/` - Individual screen components
- **Usage**: Import screens directly for web, use navigators for native

### `packages/state` - Redux State Management
- **Purpose**: Centralized state management with Redux Toolkit + Saga
- **Key Files**:
  - `src/store.ts` - Redux store configuration
  - `src/slices/` - Redux Toolkit slices
  - `src/sagas/` - Redux Saga effects
  - `src/actions/` - Action creators and selectors
- **Features**: Persistence, migrations, async actions

### `packages/ui` - Shared UI Components
- **Purpose**: Reusable UI components and themes
- **Key Files**:
  - `src/theme/` - App themes (light/dark)
  - `src/FontIcon/` - Custom icon font handling
  - `src/components/` - Shared components
- **Platform Support**: `.native.tsx` and `.web.tsx` variants

### `packages/utils` - Shared Utilities
- **Purpose**: Common utilities, helpers, and constants
- **Key Files**:
  - `src/platform.ts` - Platform detection utilities
  - `src/language.ts` - Localization setup
  - `src/colors.ts` - Color constants
  - `src/font.ts` - Font utilities
- **Features**: Cross-platform utilities, localization

### `packages/firebase` - Firebase Configuration
- **Purpose**: Firebase setup and configuration
- **Features**: Platform-specific Firebase initialization

## 🚀 Development Workflow

### Running the Applications

```bash
# Web Development
pnpm web                    # Start Next.js dev server (localhost:3000)
pnpm --filter next-app dev  # Alternative command

# Native Development  
pnpm native                 # Start Expo dev server
pnpm --filter expo-app expo:start  # Alternative command

# Production Builds
pnpm build:web             # Build web app for production
pnpm --filter expo-app build  # Build native app
```

### Development Commands

```bash
# Install dependencies
pnpm install               # Install all workspace dependencies

# Testing & Linting
pnpm test                  # Run tests across all packages
pnpm lint                  # Lint all packages

# Dependency Management (see sections below)
npm run deps:check         # Check Expo SDK compatibility
npm run deps:sync          # Sync versions from central config
npm run deps:update        # Update all dependencies
```

## 📱 Installing Native Libraries

### 1. Choose Installation Target

**For Native-Only Libraries** (e.g., camera, sensors):
```bash
# Install in Expo app only
pnpm add react-native-camera --filter expo-app
```

**For Cross-Platform Libraries** (e.g., async storage, navigation):
```bash
# Install in both apps
pnpm add @react-native-async-storage/async-storage --filter expo-app
pnpm add @react-native-async-storage/async-storage --filter next-app
```

### 2. Update Central Version Management

Edit `versions.json` to maintain consistency:

```json
{
  "native_deps": {
    "react-native-camera": "^4.2.1",
    "@react-native-async-storage/async-storage": "^1.23.1"
  }
}
```

### 3. Sync Versions Across Workspace

```bash
# Apply the centralized versions to all packages
npm run deps:sync
```

### 4. Platform-Specific Setup

**For Expo Managed Workflow:**
```bash
# Check if library requires custom config
npx expo install --check

# If needed, add to app.json plugins
```

**For Libraries Requiring Native Code:**
```bash
# Some libraries auto-configure with Expo
# Others need manual setup in expo plugins or prebuild
```

### 5. Verify Installation

```bash
# Check Expo compatibility
npm run deps:check

# Test in development
pnpm native
```

## 📈 Updating Library Versions

### Method 1: Central Version Management (Recommended)

1. **Edit `versions.json`**:
```json
{
  "navigation": {
    "@react-navigation/native": "^7.2.0"  // Updated version
  }
}
```

2. **Sync and Install**:
```bash
npm run deps:sync   # Updates all package.json files
pnpm install        # Installs new versions
```

### Method 2: Direct Update + Sync

1. **Update specific package**:
```bash
pnpm update @react-navigation/native --filter expo-app
```

2. **Sync to other packages**:
```bash
npm run deps:sync
```

### Method 3: Bulk Updates

```bash
# Update all outdated dependencies
npm run deps:update

# Check what will be updated
pnpm outdated --recursive
```

### Version Update Best Practices

1. **Always check Expo compatibility**:
```bash
npm run deps:check
```

2. **Test both platforms** after major updates:
```bash
pnpm web    # Test web
pnpm native # Test native
```

3. **Update related packages together**:
   - React Navigation packages
   - Redux packages  
   - React Native packages

## 🎯 Code Organization Guidelines

### Adding New Screens

1. **Create component** in `packages/navigation/src/components/`:
```typescript
// NewScreen.tsx
export default function NewScreen() {
  return (
    <View>
      <Text>New Screen</Text>
    </View>
  )
}
```

2. **Add to navigation** in `packages/navigation/src/navigators.tsx`:
```typescript
<RootStack.Screen 
  name="NEW_SCREEN" 
  component={NewScreen} 
/>
```

3. **For web routing**, import directly in `apps/next/app/`:
```typescript
// apps/next/app/new-route/page.tsx
import NewScreen from 'navigation/src/components/NewScreen'

export default function Page() {
  return <NewScreen />
}
```

### Adding Shared Components

1. **Create in** `packages/ui/src/components/`:
```typescript
// MyComponent.tsx - works on both platforms
// MyComponent.native.tsx - native-specific
// MyComponent.web.tsx - web-specific
```

2. **Export from** `packages/ui/src/index.ts`:
```typescript
export { default as MyComponent } from './components/MyComponent'
```

### Adding Utilities

1. **Create in** `packages/utils/src/`:
```typescript
// helpers.ts
export const formatDate = (date: Date) => {
  // Platform-agnostic logic
}
```

2. **Platform-specific utilities**:
```typescript
// storage.ts
import { isWeb } from './platform'

export const saveData = isWeb() 
  ? (data) => localStorage.setItem('key', data)
  : (data) => AsyncStorage.setItem('key', data)
```

## 🔧 Troubleshooting

### Module Resolution Issues
```bash
# Clear caches and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Expo Compatibility Issues
```bash
npm run deps:check          # Check compatibility
npm run deps:fix           # Auto-fix version mismatches
```

### TypeScript Path Issues
- Check `apps/next/tsconfig.json` has correct path mappings
- Ensure packages are in `transpilePackages` in `next.config.js`

### Metro Bundler Issues (Native)
```bash
# Clear Metro cache
pnpm --filter expo-app expo start --clear
```

## 📋 Quick Reference

### File Structure Patterns
- **Screens**: `packages/navigation/src/components/`
- **Shared Components**: `packages/ui/src/components/`
- **State Logic**: `packages/state/src/`
- **Utilities**: `packages/utils/src/`
- **Web Pages**: `apps/next/app/`
- **Native Config**: `apps/expo/`

### Import Patterns
```typescript
// Cross-package imports
import { MyComponent } from 'ui/src/components'
import { useAppSelector } from 'state/src/hooks'
import { isWeb } from 'utils/src/platform'

// Platform-specific imports
import FontIcon from 'ui/src/FontIcon' // Auto-resolves to .native/.web
```

### Environment Setup
- **Node.js**: 18+ 
- **Package Manager**: PNPM 9+
- **Mobile**: Expo CLI
- **IDE**: VSCode with React Native Tools

---

## 🚀 Happy Coding!

This architecture enables maximum code sharing while maintaining platform-specific optimizations. The centralized dependency management ensures consistency across the monorepo.

For questions or issues, refer to the individual package README files or check the troubleshooting section above.
