# Pasta Book 🍝

A React Native / Expo food-delivery app built for a mobile development cohort assignment.  
Demonstrates the full React Navigation feature set: Stack, Bottom Tabs, custom animated Drawer, deep linking, and auth persistence.

---

## Screenshots

| Onboarding | Home | Profile |
|:---:|:---:|:---:|
| ![Onboarding](screenshot/homepage.png) | ![Home](screenshot/restaurant.png) | ![Profile](screenshot/profile.png) |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server (clear cache recommended)
npx expo start --clear

# Run on a simulator / device
npx expo run:ios
npx expo run:android
```

---

## Tech Stack

| Layer | Library | Version |
|---|---|---|
| Framework | Expo SDK | ~55.0.26 |
| Language | TypeScript / React | 19.2.0 |
| Runtime | React Native | 0.83.6 |
| Navigation | React Navigation | v7 |
| Tabs | `@react-navigation/bottom-tabs` | ^7 |
| Stack | `@react-navigation/native-stack` | ^7 |
| Animations | `react-native-reanimated` | 4.2.1 |
| Gestures | `react-native-gesture-handler` | ~2.30 |
| Auth storage | `@react-native-async-storage/async-storage` | 2.2.0 |
| Icons | `@expo/vector-icons` (Ionicons) | ^15 |
| Safe Area | `react-native-safe-area-context` | ~5.6.2 |

---

## Navigation Structure

```
App
├── AuthStack  (unauthenticated / always first on launch)
│   ├── Onboarding       ← always shown at every app launch
│   └── Login            ← replace() from Onboarding when no session
│
└── DrawerNavigator (custom animated drawer — authenticated + onboarded)
    └── TabNavigator  (Bottom Tabs)
        ├── Home  →  HomeStack (NativeStack)
        │   ├── RestaurantList
        │   ├── RestaurantDetail  ← navigate() with params
        │   └── Cart              ← reset() after order placed
        ├── Search
        ├── Orders    ← badge shows cart item count
        └── Profile   ← hamburger opens Drawer
```

### Navigation Patterns Demonstrated

| Pattern | Where |
|---|---|
| `navigate` | Restaurant card → RestaurantDetail; "View Cart" → Cart |
| `goBack` | Automatic via custom header back button |
| `replace` | Onboarding "Get Started" → replaces with Login (no back) |
| `reset` (CommonActions) | Cart "Place Order" → resets stack to RestaurantList |
| Params passing | Restaurant name, cuisine, rating, etc. passed to RestaurantDetail |
| Custom header | Brand-coloured header (`#8B3A62`) via `screenOptions` in HomeStack |
| Deep link | `foodapp://restaurant/123` → opens RestaurantDetail for id 123 |

---

## Launch Flow

```
Every app launch
      │
      ▼
  OnboardingScreen   (session-only — always shows first)
      │
      │  "Get Started"
      │
      ├─ has saved session? ──Yes──► DrawerNavigator (main app)
      │
      └─ No ──► LoginScreen ──► DrawerNavigator (main app)
```

> **Why session-only?** The `onboarded` flag lives in React state only (not AsyncStorage), so it resets to `false` on every cold launch. This ensures Onboarding is always the first screen — useful for demo / presentation purposes.

---

## Auth Persistence

User login is persisted with `AsyncStorage` under the key `@pasta_auth_user`.  
On cold start, `AuthContext` restores the session before the navigation tree renders, showing a loading spinner in the interim.

```
Login  → AsyncStorage.setItem('@pasta_auth_user', JSON.stringify(user))
Logout → AsyncStorage.removeItem('@pasta_auth_user')
Launch → AsyncStorage.getItem → restore user state → skip Login on Get Started
```

---

## Tab Bar Badge

The **Orders** tab displays a live badge with the number of items currently in the cart (managed by `CartContext`). The badge disappears when the cart is empty.

---

## Tab Bar Hiding

When navigating into `RestaurantDetail` or `Cart` from the Home stack, the bottom tab bar is automatically hidden using `getFocusedRouteNameFromRoute` in `TabNavigator`.

---

## Custom Drawer

Built with React Native's `Animated` API — **no `@react-navigation/drawer`** dependency (incompatible with Reanimated v4).  
Accessible **only from the Profile tab** via the hamburger (☰) button.

### Drawer Sections

```
ORDERS
  🧾  My Orders

ACCOUNT
  ⚙️  Settings
  ❓  Help

─────────────────
  🚪  Log Out
```

---

## Project Structure

```
├── App.tsx                      Root component, NavigationContainer, providers
├── index.ts                     Entry point (GestureHandler first import)
├── app.json                     Expo config (scheme: "foodapp")
│
├── context/
│   ├── AuthContext.tsx           Auth state + AsyncStorage + session onboarding flag
│   └── CartContext.tsx           Cart state (add / remove / update items)
│
├── navigation/
│   ├── AuthStack.tsx             Onboarding → Login (unauthenticated)
│   ├── HomeStack.tsx             RestaurantList → RestaurantDetail → Cart
│   ├── TabNavigator.tsx          Bottom tabs (Home / Search / Orders / Profile)
│   └── DrawerNavigator.tsx       Custom animated drawer wrapper
│
├── screens/
│   ├── OnboardingScreen.tsx      Welcome + Get Started (always first on launch)
│   ├── LoginScreen.tsx           Email / name sign-in form
│   ├── HomeScreen.tsx            Restaurant list
│   ├── RestaurantDetailScreen.tsx  Menu + add-to-cart
│   ├── CartScreen.tsx            Cart items + checkout (CommonActions.reset)
│   ├── SearchScreen.tsx          Search restaurants
│   ├── OrdersScreen.tsx          Active + past orders
│   ├── ProfileScreen.tsx         User profile + drawer trigger
│   └── SettingsScreen.tsx        App settings + logout
│
└── styles/
    ├── colors.ts                 Shared brand colour tokens
    ├── OnboardingScreen.styles.ts
    ├── LoginScreen.styles.ts
    ├── HomeScreen.styles.ts
    ├── RestaurantDetailScreen.styles.ts
    ├── CartScreen.styles.ts
    ├── SearchScreen.styles.ts
    ├── OrdersScreen.styles.ts
    ├── ProfileScreen.styles.ts
    ├── SettingsScreen.styles.ts
    └── DrawerNavigator.styles.ts
```

---
