import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// دالة لحفظ مفتاح الدخول
const saveToken = async (key: string, value: string) => {
  if (Platform.OS === 'web') {
    localStorage.setItem(key, value);
  } else {
    await SecureStore.setItemAsync(key, value);
  }
};

// دالة لاسترجاع مفتاح الدخول
const getToken = async (key: string) => {
  if (Platform.OS === 'web') {
    return localStorage.getItem(key);
  } else {
    return await SecureStore.getItemAsync(key);
  }
};

// تصدير الدوال لاستخدامها في Clerk
export const tokenCache = {
  getToken,
  saveToken,
};