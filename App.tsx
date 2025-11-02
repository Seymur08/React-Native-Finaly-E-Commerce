/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import "./global.css"
import './src/locales/index.js'
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import Navigator from './src/stacks/Navigator.jsx'

import React, { useEffect, useState } from 'react';
import { useMMKVBoolean, useMMKVObject } from "react-native-mmkv";
import { useTranslation } from 'react-i18next'
import messaging, { AuthorizationStatus } from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';
import Loading from "./src/components/Loading.jsx"
import OnBoarding from "./src/components/OnBoarding.jsx"
import SplashScreen from "./src/screens/OnBoarding/SplashScreen.jsx"
import LoginScreen from "./src/screens/Auth/LoginScreen.jsx"
import { Text } from "react-native-svg";
import StyledView from "./src/components/StyledView.jsx";
import AsyncStorage from '@react-native-async-storage/async-storage';





function App() {
  const [fcmToken, setFcmToken] = useState<string | null>(null);
  const isDarkMode = useColorScheme() === 'dark';

  const { i18n } = useTranslation();

  const [selectedLanguage, setSelectedLanguage] = useMMKVObject("selectedLanguage")

  const [showSplash, setShowSplash] = useState(true);


  useEffect(() => {
    // @ts-ignore
    selectedLanguage && i18n.changeLanguage(selectedLanguage.value)
  }, [selectedLanguage])


  useEffect(() => {
    // 1️⃣ Request permissions
    async function requestPermission() {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === AuthorizationStatus.AUTHORIZED ||
        authStatus === AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        console.log('Notification permission granted:', authStatus);

        // 2️⃣ Get FCM token
        const token = await messaging().getToken();
        setFcmToken(token);
        console.log('FCM Token:', token);
      } else {
        console.log('Notification permission denied');
      }
    }

    requestPermission();

    // 3️⃣ Foreground message handler
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('📩 Foreground message received:', remoteMessage);

      const newNotification = {
        id: Date.now(),
        title: remoteMessage.notification?.title || "New Notification",
        text: remoteMessage.notification?.body || "there is a message",
        unread: true,
      };

      // 🔹 Köhnə bildirişləri götür
      const existing = await AsyncStorage.getItem('notifications');
      const parsed = existing ? JSON.parse(existing) : [];

      // 🔹 Yeni bildirişi əlavə et
      const updated = [newNotification, ...parsed];
      await AsyncStorage.setItem('notifications', JSON.stringify(updated));

      // Show local notification
      await notifee.displayNotification({
        title: remoteMessage.notification?.title || 'Foreground Notification',
        body: remoteMessage.notification?.body || 'You have a new message!',
        android: {
          channelId: 'default',
          importance: AndroidImportance.HIGH,
        },
      });
    });

    return unsubscribe;
  }, []);

  return (
    <SafeAreaProvider>
      {/* <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} /> */}
      {/* <AppContent /> */}

      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
        // <AppContent />
        // <LoginScreen />
        <Navigator />
      )}
      {/* <OnBoarding /> */}
    </SafeAreaProvider>
  );
}


function AppContent() {
  const [loading, setloading] = useMMKVBoolean("loading")
  const safeAreaInsets = useSafeAreaInsets();
  const insets = useSafeAreaInsets();


  return (
    <View
      style={{
        flex: 1,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        position: "relative"

      }}>
      {loading ? <Loading /> : null}
      <Navigator />
    </View>
    // <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    //   <Text>Ana səhifə başladı 🚀</Text>
    // </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;


