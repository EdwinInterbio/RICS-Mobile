import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { styles } from './styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoadingOverlay from '../../components/LoadingOverlay';
import { COLORS } from '../../theme/theme';
import { useNavigation } from '@react-navigation/native';

const STORAGE_KEY = 'X_API_KEY';

const Settings = () => {
  const navigation = useNavigation();

  //* ========== STATE ========== *//
  const [apiKey, setApiKey] = useState<string>('');
  const [loading, setLoading] = useState(false);

  //* ========== LOAD API KEY ========== *//
  useEffect(() => {
    const loadApiKey = async () => {
      try {
        const savedKey = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedKey !== null) {
          setApiKey(savedKey);
        }
      } catch {}
    };

    loadApiKey();
  }, []);

  //* ========== HANDLE SAVE API KEY ========== *//
  const handleSave = async () => {
    Keyboard.dismiss();
    setLoading(true);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, apiKey);
      await new Promise<void>(resolve => setTimeout(resolve, 2000));
      navigation.navigate('Home' as never);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>X-API-Key</Text>
      <TextInput
        style={styles.input}
        placeholder="XIWG9fizVceMWi5..."
        value={apiKey}
        onChangeText={setApiKey}
        placeholderTextColor={COLORS.gray}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={styles.btnText}>Save</Text>
      </TouchableOpacity>
      <LoadingOverlay visible={loading} />
    </View>
  );
};

export default Settings;
