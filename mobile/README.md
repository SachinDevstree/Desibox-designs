# Desibox Mobile App

React Native / Expo mobile application for Desibox - an AI-powered South Asian food and grocery delivery platform.

## Features

- **Home Screen**: Browse featured stores, restaurants, and grocery shops
- **Store Detail**: Matsmart-style layout with sidebar navigation, product sections (Festive, Featured, Popular, New Arrivals)
- **AI Features**:
  - Meal Planner: Generate personalized weekly meal plans
  - Voice Order: Order by speaking
  - Snap & Cook: Photo recognition for recipes and ingredients
- **AI Assistant**: In-store chat assistant for recommendations
- **Cart & Checkout**: Full cart management with checkout flow
- **Profile**: Order history, chat history, settings

## Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Studio (for emulator)
- Expo Go app on your physical device (optional)

## Setup

1. Navigate to the mobile directory:
   ```bash
   cd mobile
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npx expo start
   ```

4. Run on your preferred platform:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

## Project Structure

```
mobile/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Home screen
│   │   ├── ai-features.tsx # AI features hub
│   │   ├── orders.tsx     # Order history
│   │   └── profile.tsx    # User profile
│   ├── store/[id].tsx     # Store detail screen
│   ├── cart.tsx           # Shopping cart
│   ├── ai-assistant.tsx   # AI chat assistant
│   └── _layout.tsx        # Root layout
├── constants/
│   ├── theme.ts           # Design tokens (colors, spacing, etc.)
│   └── data.ts            # Shared data and types
├── context/
│   ├── CartContext.tsx    # Cart state management
│   └── ChatContext.tsx    # Chat history management
├── app.json               # Expo configuration
├── package.json           # Dependencies
└── tsconfig.json          # TypeScript config
```

## Building for Production

### iOS
```bash
eas build --platform ios
```

### Android
```bash
eas build --platform android
```

## Design System

The app uses a consistent design system with:
- Primary color: #E31837 (Desibox red)
- Spacing scale: xs(4), sm(8), md(12), lg(16), xl(20), 2xl(24), 3xl(32), 4xl(40)
- Border radius: sm(6), md(8), lg(12), xl(16), 2xl(20), 3xl(24), full(9999)
- Font sizes: xs(10), sm(12), md(14), lg(16), xl(18), 2xl(20), 3xl(24), 4xl(30)

## API Integration

The app currently uses mock data. To connect to a real backend:

1. Update the API base URL in a new `constants/api.ts` file
2. Replace mock data fetching with actual API calls
3. Implement authentication flow

## License

Proprietary - Desibox Inc.
