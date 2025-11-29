# AI Chatbot

A React Native chat application for Istanbul travel recommendations and bookings.

## Technologies

- React Native with Expo
- TypeScript
- Expo Router
- AsyncStorage
- WebView

## Features

- Chat history saved locally
- Product recommendations with clickable links
- Clean component architecture
- Dark/light theme support
- Modern, minimal design
- Well-organized project structure

## Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Setup environment variables**

   Copy the example file (.env.example) and add your API key:

   ```bash
   cp .env.example .env
   ```

   Then edit `.env` and replace the placeholder with your actual API key:

   ```
   EXPO_PUBLIC_ACCESS_KEY=your_actual_api_key_here
   ```

3. **Start the development server**

   ```bash
   npx expo start
   ```

4. **Run on device**
   - **iOS**: Press `i` in the terminal or scan QR code with iOS device
   - **Android**: Press `a` in the terminal or scan QR code with Android device
   - **Expo Go**: Download Expo Go app and scan the QR code

## Project Structure

```
├── app/
│   ├── index.tsx
│   └── _layout.tsx
├── components/chat/
│   ├── ChatHeader.tsx
│   ├── MessageBubble.tsx
│   ├── MessageInput.tsx
│   ├── MessageList.tsx
│   ├── SurveyModal.tsx
│   ├── WebViewModal.tsx
│   └── types.ts
├── hooks/
│   ├── useChatAPI.ts
│   ├── useChatHistory.ts
│   └── useSession.ts
├── config/
│   ├── api.ts
│   └── ui.ts
└── assets/
```

## Screenshots

### iOS

<div align="center">

<img src="assets/images/screens/ios/IMG_4944.PNG" width="200" />
<img src="assets/images/screens/ios/IMG_4945.PNG" width="200" />
<img src="assets/images/screens/ios/IMG_4940.PNG" width="200" />
<img src="assets/images/screens/ios/IMG_4941.PNG" width="200" />
<img src="assets/images/screens/ios/IMG_4943.PNG" width="200" />
<img src="assets/images/screens/ios/IMG_4946.PNG" width="200" />

</div>

### Android

<div align="center">

<img src="assets/images/screens/android/Screenshot_1764390697.png" width="200" />
<img src="assets/images/screens/android/Screenshot_1764390707.png" width="200" />
<img src="assets/images/screens/android/Screenshot_1764389992.png" width="200" />
<img src="assets/images/screens/android/Screenshot_1764390012.png" width="200" />
<img src="assets/images/screens/android/Screenshot_1764390397.png" width="200" />
<img src="assets/images/screens/android/Screenshot_1764390432.png" width="200" />

</div>
