import React, { useState } from 'react';
import { Alert } from 'react-native';
import LandingPage from './components/LandingPage/LandingPage';
import SignUpPage from './components/SignUpPage/SignUpPage';
import SignInPage from './components/SignInPage/SignInPage';
import HomePage from './components/HomePage/HomePage';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('landing'); // 'landing', 'signup', 'signin'
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleGetStarted = () => {
    setCurrentScreen('signup');
  };

  const handleGoogleLogin = () => {
    // TODO: Add Google authentication
    Alert.alert('Google Login', 'Google login will be implemented with backend');
  };

  const handleSignIn = () => {
    setCurrentScreen('signin');
  };

  const handleBackToLanding = () => {
    setCurrentScreen('landing');
  };

  const handleSignUp = () => {
    setCurrentScreen('signup');
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setCurrentScreen('landing');
  };

  return (
    <>
      {isLoggedIn ? (
        <HomePage onLogout={handleLogout} />
      ) : (
        <>
          {currentScreen === 'landing' && (
            <LandingPage onGetStarted={handleGetStarted} />
          )}
          {currentScreen === 'signup' && (
            <SignUpPage 
              onBack={handleBackToLanding}
              onSignIn={handleSignIn}
              onGoogleLogin={handleGoogleLogin}
            />
          )}
          {currentScreen === 'signin' && (
            <SignInPage 
              onBack={handleBackToLanding}
              onSignUp={handleSignUp}
              onGoogleLogin={handleGoogleLogin}
              onLoginSuccess={handleLoginSuccess}
            />
          )}
        </>
      )}
    </>
  );
}
