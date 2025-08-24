# 🏗️ Padmodaya Architecture Summary

Quick reference for developers to understand the codebase structure and development workflow.

## 📁 Where to Write Code

### Adding New Screens
```
packages/navigation/src/components/NewScreen.tsx
```

### Adding Shared Components  
```
packages/ui/src/components/MyComponent.tsx
```

### Adding State Logic
```
packages/state/src/slices/mySlice.ts
packages/state/src/sagas/MySaga.ts
```

### Adding Utilities
```
packages/utils/src/helpers.ts
```

### Adding Web Pages
```
apps/next/app/my-route/page.tsx
```

## 📦 Available Modules in Packages

| Package | Purpose | Key Files |
|---------|---------|-----------|
| `packages/app` | Main app provider | `provider/index.tsx` |
| `packages/navigation` | Screens & navigation | `src/components/`, `src/navigators.tsx` |
| `packages/state` | Redux state management | `src/store.ts`, `src/slices/`, `src/sagas/` |
| `packages/ui` | Shared UI components | `src/components/`, `src/theme/` |
| `packages/utils` | Common utilities | `src/platform.ts`, `src/language.ts` |
| `packages/firebase` | Firebase config | `src/config.ts` |

## 🚀 How to Run Applications

```bash
# Web Development (localhost:3000)
pnpm web
# or
pnpm --filter next-app dev

# Native Development
pnpm native  
# or
pnpm --filter expo-app expo:start

# Production Build
pnpm build:web
```

## 📱 How to Install Native Libraries

### Step 1: Install Package
```bash
# For native-only libraries
pnpm add react-native-camera --filter expo-app

# For cross-platform libraries  
pnpm add @react-native-async-storage/async-storage --filter expo-app
pnpm add @react-native-async-storage/async-storage --filter next-app
```

### Step 2: Update Central Versions
Edit `versions.json`:
```json
{
  "native_deps": {
    "react-native-camera": "^4.2.1"
  }
}
```

### Step 3: Sync Across Workspace
```bash
npm run deps:sync
```

### Step 4: Verify Compatibility
```bash
npm run deps:check
```

## 📈 How to Update Library Versions

### Method 1: Central Management (Recommended)
1. Edit `versions.json`
2. Run `npm run deps:sync`
3. Run `pnpm install`

### Method 2: Direct Update
```bash
pnpm update package-name --filter app-name
npm run deps:sync
```

### Method 3: Bulk Update
```bash
npm run deps:update
```

## 🎯 Import Patterns

```typescript
// Cross-package imports
import { MyComponent } from 'ui/src/components'
import { useAppSelector } from 'state/src/hooks'
import { isWeb } from 'utils/src/platform'

// Platform-specific (auto-resolves to .native/.web)
import FontIcon from 'ui/src/FontIcon'
```

## 🔧 Development Commands

```bash
# Dependency Management
npm run deps:check     # Check Expo compatibility
npm run deps:sync      # Sync versions from central config
npm run deps:update    # Update all dependencies

# Development
pnpm install          # Install dependencies
pnpm test            # Run tests
pnpm lint            # Lint code
```

---

📚 **For complete documentation, see [Developer Guide](../docs/DEVELOPER_GUIDE.md)**
