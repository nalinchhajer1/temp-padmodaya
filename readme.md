# Padmodaya Jain Calendar 🕴

A cross-platform Jain calendar application built with Solito monorepo architecture.

📚 **[See Developer Guide](./docs/DEVELOPER_GUIDE.md)** for complete development documentation.

## ⚡️ Instantly clone & deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fnandorojo%2Fsolito%2Ftree%2Fmaster%2Fexample-monorepos%2Fblank&env=ENABLE_ROOT_PATH_BUILD_CACHE&root-directory=apps/next&envDescription=Set%20this%20environment%20variable%20to%201%20for%20Turborepo%20to%20cache%20your%20node_modules.&envLink=https%3A%2F%2Ftwitter.com%2Fjaredpalmer%2Fstatus%2F1488954563533189124&project-name=solito-app&repo-name=solito-app&demo-title=Solito%20App%20%E2%9A%A1%EF%B8%8F&demo-description=React%20Native%20%2B%20Next.js%20starter%20with%20Solito.%20Made%20by%20Fernando%20Rojo.&demo-url=https%3A%2F%2Fsolito.dev%2Fstarter&demo-image=https%3A%2F%2Fsolito.dev%2Fimg%2Fog.png&build-command=cd+..%2F..%3Bnpx+turbo+run+build+--filter%3Dnext-app)

## 🔦 About

This monorepo is a blank(ish) starter for an Expo + Next.js app.

While it's pretty barebones, it does a lot of the annoying config for you. The folder structure is opinionated, based on my long experience building for this stack.

## 📦 Included packages

- `solito` for cross-platform navigation
- Expo SDK 53
- Next.js 15
- React Navigation 7
- React 19 (read more below)
- React Compiler

For more, see the [compatibility docs](https://solito.dev/compatibility).

## 🗂 Folder layout

- `apps` entry points for each app

  - `expo`
  - `next`

- `packages` shared packages across apps
  - `app` you'll be importing most files from `app/`
    - `features` (don't use a `screens` folder. organize by feature.)
    - `provider` (all the providers that wrap the app, and some no-ops for Web.)
    - `navigation` Next.js has a `pages/` folder. React Native doesn't. This folder contains navigation-related code for RN. You may use it for any navigation code, such as custom links.

You can add other folders inside of `packages/` if you know what you're doing and have a good reason to.

## 🏁 Quick Start

```bash
# Install dependencies
pnpm install

# Start web app (localhost:3000)
pnpm web

# Start native app
pnpm native
```

📚 **For detailed setup, architecture, and development workflow, see the [Developer Guide](./docs/DEVELOPER_GUIDE.md)**

## 🛠️ Technology Stack

- **Package Manager**: PNPM with workspace support & central version management
- **Web**: Next.js 15 with React 19
- **Native**: Expo SDK 52 with React Native 0.76.9
- **State**: Redux Toolkit + Redux Saga + Redux Persist
- **Navigation**: React Navigation 7 (native) + Solito (web)
- **Styling**: React Native styling + platform-specific overrides
- **Languages**: TypeScript, internationalization support

## 📦 Project Packages

- **`packages/app`** - Core app provider & navigation setup
- **`packages/navigation`** - Screen components & navigation logic  
- **`packages/state`** - Redux store, actions, reducers, sagas
- **`packages/ui`** - Shared UI components & themes
- **`packages/utils`** - Shared utilities & helpers
- **`packages/firebase`** - Firebase configuration

## 🔄 Dependency Management

This project uses centralized dependency management via `versions.json`:

```bash
# Add native library
pnpm add react-native-camera --filter expo-app
npm run deps:sync  # Sync versions across packages

# Update dependencies  
npm run deps:update

# Check Expo compatibility
npm run deps:check
```

## 🎙 About the creator

Follow Fernando Rojo on Twitter: [@FernandoTheRojo](https://twitter.com/fernandotherojo)

## 🧐 Why use Expo + Next.js?

See my talk about this topic at Next.js Conf 2021:

<a href="https://www.youtube.com/watch?v=0lnbdRweJtA"><img width="1332" alt="image" src="https://user-images.githubusercontent.com/13172299/157299915-b633e083-f271-48c6-a262-7b7eef765be5.png">
</a>
