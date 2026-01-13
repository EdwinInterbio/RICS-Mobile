/* eslint-disable react-native/no-inline-styles */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useRef } from 'react';
import { styles } from './styles';
import LinearGradient from 'react-native-linear-gradient';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { COLORS } from '../../theme/theme';
import { menuItems } from '../../data/menu';
import { MenuItemTypes } from '../../types/global';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ensureApiKey } from '../../utils/storage';

const Home = () => {
  const navigation = useNavigation();
  const tapCountRef = useRef(0);

  //* ========== HANDLE MOVE TO SETTINGS SCREEN ========== *//
  const handleSecretTap = () => {
    tapCountRef.current += 1;

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      navigation.navigate('Settings' as never);
    }
  };

  //* ========== HANDLE MOVE EACH FEATURE ========== *//
  const handleMenuPress = async (item: MenuItemTypes) => {
    if (item.disabled) return;

    const hasApiKey = await ensureApiKey();
    if (!hasApiKey) return;

    if (item.route) {
      navigation.navigate(item.route as never);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Choose a feature to start!</Text>
        <View style={styles.btnWrapper}>
          {menuItems.map((item: MenuItemTypes, idx: number) => (
            <TouchableOpacity
              style={styles.cardShadow}
              key={idx}
              disabled={item.disabled}
              onPress={() => handleMenuPress(item)}
            >
              <LinearGradient
                colors={
                  item.disabled ? ['#ccc', '#FFFFFF'] : ['#b1dcfaff', '#FFFFFF']
                }
                style={styles.btn}
              >
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: 20,
                    gap: 10,
                  }}
                >
                  <Ionicons
                    name={item.icon as any}
                    size={30}
                    color={item.disabled ? COLORS.gray : COLORS.primary}
                  />
                  <Text
                    style={[
                      styles.featureTitle,
                      item.disabled && styles.disabledText,
                    ]}
                  >
                    {item.title}
                  </Text>
                  <Text
                    style={[
                      styles.featureDesc,
                      item.disabled && styles.disabledText,
                    ]}
                  >
                    {item.desc}
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.versionText} onPress={handleSecretTap}>
          Secure & Private Authentication
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Home;
