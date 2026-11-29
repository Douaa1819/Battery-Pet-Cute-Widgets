# VoltPuff – Cute Battery Pets

React Native (Expo SDK 58, TypeScript, Expo Router). Your phone's real battery level and charging state drive a pastel pet,
earn "sparks", and feed home-screen / lock-screen widgets.

## Run it

```bash
npm install
npx expo prebuild          # generates ios/ and android/ (widgets need native code)
npx expo run:android       # or: npx expo run:ios   (macOS + Xcode)
```

Widgets, the battery module and notifications need a **development build** — they do not work in Expo Go.
Cloud builds: `npx eas-cli build --profile development --platform android|ios`.

Before the first iOS build set your Apple team: `expo.ios.appleTeamId` in `app.json`
(the widget extension and the `group.com.voltpuff.app` App Group must be signed with it).

### Design check in a browser (no device)
`npx expo start --web`, then open e.g. `/?battery=15&charging=0` or `/charging?battery=78&charging=1`.
The `battery`/`charging` query params only exist on web, to preview any level or state.

## What is where

```
src/theme/tokens.ts      ← the one tokens file: colours, fonts, gradients, radii, shadows, colour themes
src/app/                 ← routes: welcome, settings, (tabs)/{index,pets,themes} + moods, charging, collection, widgets
src/components/          ← Screen/Header, TabBar, Card, PrimaryButton, BatteryGlyph, Decor (animations), home/*
src/hooks/useBattery.tsx ← real level + charging state (expo-battery), session gain, time estimates
src/services/Engine.tsx  ← side-effects: sparks, streak, alerts, haptics/sounds, charging screen, widget sync
src/services/alerts.ts   ← low-battery / fully-charged notifications (+ backgroundTask.ts every ~15 min)
src/state/               ← persisted store (AsyncStorage): pet, theme, name, toggles, sparks, unlocks, streak
src/widgets/android/     ← Android App Widgets (react-native-android-widget, Small + Medium)
targets/widget/          ← iOS WidgetKit extension (SwiftUI): small, medium + lock-screen circular/rectangular/inline
assets/images, sounds    ← artwork taken from the design, plus tiny chirp/purr sounds
```

## Behaviour

- **Mood** follows the level: 80–100 happy · 50–79 cozy · 20–49 sleepy · 0–19 snoozing (Low-battery screen); plugged in = super charged.
- **Charging**: plugging in opens the Charging screen — spinning glow ring, bouncing pet, sparkles, pulsing bolts (toggle in Settings).
- **Sparks**: +1 per % gained while charging, +10 for a full charge. A daily charge builds the streak. New installs get a 340-spark welcome gift.
  Unlock Moon Fox (500), Star Pup (800), Midnight (300), Sakura (400) with sparks; Boba Panda (7-day) and Sunset (5-day) with streaks.
- **Widgets**: the app pushes level/pet/mood to the widgets on every change (iOS: shared App Group; Android: widget task).
- **Persistence**: pet, theme, name, toggles, sparks, unlocks and streak are saved on the device.

## Honest notes

- Not run on a physical device or simulator here: the JS type-checks, bundles for web, and `expo prebuild` generates both native
  projects (widget receivers on Android, WidgetKit target + App Group on iOS). Swift/Kotlin were not compiled.
- Android has no lock-screen widgets; the lock-screen widgets are iOS-only. Widget fonts on iOS use the system rounded face.
- The design only supplied full artwork for Cloud Cat. Berry Bunny, Sunny Chick and the theme icons were cut out of the mockup PNG
  (one pose each; the "sleepy" look is a tint). Moon Fox, Boba Panda and Star Pup are simple placeholder illustrations — swap the files in `assets/images`.
- "Fast charging · 20W" in the mockup needs data the OS does not expose, so the pill shows "Charging". Charge-time estimates use the measured rate.
