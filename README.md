# FoodTrack

A food ordering app with live order tracking, built with Expo (React Native) + TypeScript. No backend — everything (menus, cart, orders, auth) runs locally on-device.

**Live web preview:** https://6a4b26b1b593e7af01de6968--fooddeliveryappchaturya.netlify.app/

## Tech stack

- Expo (managed workflow) + TypeScript
- React Navigation (stack + bottom tabs)
- Zustand (persisted via AsyncStorage) for state management
- react-native-reanimated for animations
- A small in-house design system (`src/design-system/`)

## Demo login

```
Email:    alex.morgan@example.com
Password: password123
```

Or tap "Sign Up" to create a new account (stored locally on the device only).

## Getting started

```bash
npm install
npm start
```

This prints a QR code. What you do with it depends on how you want to run the app — see below.

## Running on your phone (Expo Go)

1. Install the **Expo Go** app from the App Store / Play Store.
2. If your phone and computer are on the **same WiFi network**, just run `npm start` and scan the QR code.
3. If that fails to connect (firewall, VPN, different networks, corporate WiFi, etc.), use tunnel mode instead — it routes through Expo's relay so local network issues don't matter:
   ```bash
   npm run start:tunnel
   ```
   Wait for **"Tunnel ready"**, then scan the QR code it prints. Keep that terminal window open the whole time you're testing — closing it kills the tunnel and the app will show `ERR_NGROK_3200` on your phone.

### Troubleshooting Expo Go errors

- **"Failed to parse manifest JSON"** — almost always a network issue (phone and computer not on the same network, or a firewall/VPN is intercepting the request). Try tunnel mode (above).
- **"App entry point named 'main' was not found" / "Runtime not ready" / "Exception in host function"** — this means the native module versions installed don't match what's compiled into your installed Expo Go app's binary (most commonly `react-native-worklets`, which `react-native-reanimated` depends on). Check what Expo Go's SDK expects:
  ```bash
  cat node_modules/expo/bundledNativeModules.json
  ```
  and make sure `package.json` pins matching versions, then reinstall (`rm -rf node_modules package-lock.json && npm install`) and clear the Metro cache (`npx expo start -c`).
- **Version mismatch between the project's Expo SDK and your Expo Go app** — Expo Go (from the app store) only supports the current SDK release. Either update Expo Go, or align the project to your Expo Go's SDK version with `npx expo install expo@<version>` followed by `npx expo install --fix`.

## Running in a browser (web)

```bash
npm run web
```

This runs the exact same React Native code via `react-native-web` — it is not a separate website, just the same app rendered in a browser instead of on a phone. Handy for quick iteration without a device.

## "I want this as an actual app" — your options

| Option | What it gives you | Effort |
|---|---|---|
| **Add to Home Screen** from the deployed web link | An icon that opens full-screen with no browser bar — feels like an app. Still a website under the hood. | None — works today from the Netlify link above (Safari: Share → Add to Home Screen; Chrome: ⋮ menu → Add to Home screen) |
| **Expo Go** | Real native app behavior, but requires a dev server (`npm run start:tunnel`) running on a computer each time. | Low — see "Running on your phone" above |
| **EAS Build** (standalone APK/IPA) | A real installable app, no dev server or Expo Go needed afterward. | Higher — needs a free Expo/EAS account; iOS additionally needs an Apple Developer account ($99/yr) to install outside TestFlight review. Run `npx eas build --platform android` (or `ios`) once configured. |

## Deploying the web build (Netlify)

The web build is a static export and can be hosted anywhere that serves static files:

```bash
npx expo export --platform web
```

This outputs to `dist/`. On Netlify: connect the GitHub repo, set the build command to `npx expo export --platform web` and the publish directory to `dist`.

## Project structure

```
src/
  design-system/     # Reusable UI primitives (Button, Card, Badge, Skeleton, ...)
  context/           # Theme (light/dark) context
  navigation/         # React Navigation stacks (auth, tabs, root)
  types/              # Shared TypeScript domain types
  utils/              # Validation + formatting helpers
  services/           # Notifications + order-status simulator
  features/
    auth/             # Login/signup (local, mock auth — no backend)
    restaurants/      # Home screen, restaurant detail, mock menu data
    cart/             # Cart state + screen
    checkout/         # Checkout screen, address form, card payment form
    orders/           # Order state machine, tracking, history
    profile/          # Profile screen, saved addresses
```

## Notes on scope

This is a demo/portfolio app — there is no backend:

- Auth is local-only (accounts and passwords are stored in AsyncStorage on-device, not a real security boundary).
- Card payment is simulated — any well-formed 16-digit number passes validation (15 for Amex), no real processor is involved, and no card is ever charged.
- Order status transitions are simulated on a timer, not driven by a real delivery network.
