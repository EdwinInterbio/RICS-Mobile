import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';

const X_API_KEY = 'X_API_KEY';

export const getApiKey = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(X_API_KEY);
  } catch {
    return null;
  }
};

export const ensureApiKey = async () => {
  const apiKey = await getApiKey();
  if (!apiKey) {
    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: 'X-API-Key Not Found!',
    });
    return false;
  }
  return true;
};
