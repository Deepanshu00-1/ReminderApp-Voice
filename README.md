# 📱 Remind Me! - Voice-Based Reminder Mobile App

A beautiful React Native mobile application built with Expo for creating and managing reminders using voice commands. Features include user authentication, reminder list management, and smart notifications.

## ✨ Features

- **Landing Page**: Beautiful welcome screen with app features
- **User Authentication**: Sign up and Sign in pages with form validation
- **Home Dashboard**: Clean interface showing all your reminders
- **Reminder Management**: View, add, and delete reminders
- **Voice-to-Reminder**: Planned feature for voice command integration
- **Smart Notifications**: Get notified at the right time (coming soon)
- **Modern UI**: Clean, minimalist design with smooth animations

## 🚀 Tech Stack

- **React Native** 0.81.5
- **Expo SDK** 54.0.0
- **React** 19.1.0
- **Expo Notifications** for push notifications
- **Expo SQLite** for local data storage

## 📋 Prerequisites

- Node.js (version 18 or higher)
- npm or yarn
- Expo Go app on your mobile device (for testing)
- iOS Simulator (Mac only) or Android Emulator (optional)

## 📁 Project Structure

```
app/
├── frontend/          # React Native frontend application
│   ├── App.js
│   ├── components/
│   ├── app.json
│   ├── package.json
│   └── babel.config.js
└── backend/           # Backend server (to be implemented)
```

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/remind-me-app.git
cd remind-me-app
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

**Important**: After installing, fix any compatibility issues:

```bash
npx expo install --fix
```

## 🎯 Running the App

### Start the Development Server

**Important**: All commands should be run from the `frontend/` directory:

```bash
cd frontend
npm start
```

This will start the Expo development server and display a QR code.

### View on Mobile Device

#### Using Expo Go (Recommended)

1. Install **Expo Go** on your mobile device:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Open Expo Go and scan the QR code from your terminal

3. The app will load on your device!

#### Using iOS Simulator (Mac only)

```bash
cd frontend
npm run ios
```

#### Using Android Emulator

```bash
cd frontend
npm run android
```

#### Running on Web

```bash
cd frontend
npm run web
```

## 🧪 Test Login Credentials

For testing purposes, use these hardcoded credentials:

- **Email**: `test@example.com`
- **Password**: `password`

These credentials are pre-filled in the Sign In page for easy testing.

## 📁 Detailed Project Structure

```
app/
├── frontend/                  # React Native frontend
│   ├── App.js                 # Main app component with navigation
│   ├── app.json               # Expo configuration
│   ├── babel.config.js        # Babel configuration
│   ├── package.json           # Frontend dependencies
│   └── components/
│       ├── LandingPage/       # Landing/welcome screen
│       ├── SignUpPage/        # User registration page
│       ├── SignInPage/        # User login page
│       ├── HomePage/          # Main dashboard after login
│       ├── AddReminderOption/  # Add reminder options
│       ├── VoiceRecord/       # Voice recording component
│       └── ManualReminder/    # Manual reminder entry (with Edit components)
├── backend/                   # Backend server (to be implemented)
└── README.md                  # This file
```

## 🎨 Screenshots

- Landing Page: Welcome screen with app features
- Sign Up/Sign In: User authentication forms
- Home Page: Dashboard with reminder list

## 🔧 Development

### Hot Reload

Changes to your code will automatically reload on your device.

### Debugging

- **iOS**: Press `Cmd+D` to open developer menu
- **Android**: Press `Cmd+M` or shake device

### Logs

Check the terminal for console logs and errors.

## 📱 Current Status

### ✅ Completed

- Landing page with beautiful UI
- User authentication flow (Sign up/Sign in)
- Home dashboard with reminder list
- Test login functionality
- Component-based architecture
- Responsive design

### 🚧 In Progress / Planned

- Backend API integration
- Real user authentication
- Google OAuth login
- Voice recording feature
- Reminder creation functionality
- Push notifications
- Data persistence
- Calendar integration
- Location-based reminders

## 🐛 Troubleshooting

### Common Issues

1. **QR Code not working**: Ensure your phone and computer are on the same WiFi network
2. **App not loading**: Try restarting the development server (from `frontend/` directory: `npm start`)
3. **Dependencies issues**: Delete `node_modules` and run `npm install` again (from `frontend/` directory)
4. **Metro bundler errors**: Clear cache with `npx expo start -c` (from `frontend/` directory)
5. **Wrong directory**: Make sure you're running commands from the `frontend/` folder, not the root

### Getting Help

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Discord Community](https://chat.expo.dev/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

[@Deepanshu00-1](https://github.com/Deepanshu00-1)

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev/)
- UI inspired by modern mobile design principles
- Icons and emojis from various sources

---

Made with ❤️ using React Native & Expo