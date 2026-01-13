/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  Image,
  ScrollView,
  NativeEventEmitter,
  NativeModules,
} from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { styles } from './styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../../components/CustomButton';
import Toast from 'react-native-toast-message';
import LoadingOverlay from '../../components/LoadingOverlay';
import { uploadLunaImageMobile } from '../../services/liveness';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import RNFS from 'react-native-fs';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Liveness'>;

const Liveness = () => {
  // * ========== STATE ========== *//
  const navigation = useNavigation<NavigationProp>();
  const { LivenessModule } = NativeModules;
  const [loading, setLoading] = useState<boolean>(false);

  const emitter = useMemo(
    () => new NativeEventEmitter(LivenessModule),
    [LivenessModule],
  );

  const hasUploadedRef = useRef(false);

  useEffect(() => {
    const subscription = emitter.addListener(
      'onLivenessImageReady',
      async (base64: string) => {
        if (hasUploadedRef.current) {
          console.log('Liveness already uploaded, ignore');
          return;
        }
        hasUploadedRef.current = true;
        setLoading(true);
        try {
          // 1. Simpan base64 ke file sementara
          const path = `${RNFS.CachesDirectoryPath}/liveness.jpg`;
          await RNFS.writeFile(path, base64, 'base64');

          // 2. Upload pakai fungsi yang sudah ada
          const response = await uploadLunaImageMobile({
            uri: 'file://' + path,
            fileName: 'liveness.jpg',
          });

          console.log('LIVENESS RESPONSE:', response);

          // 3. Navigasi ke ResultCard
          navigation.navigate('Result', {
            data: response,
          });

          Toast.show({
            type: 'success',
            text1: 'Liveness Success',
            text2: 'Image uploaded successfully',
          });
        } catch (err: any) {
          hasUploadedRef.current = false;
          Toast.show({
            type: 'error',
            text1: 'Liveness Error',
            text2: err.message || 'Something went wrong',
          });
          console.log('LIVENESS ERROR:', err);
        } finally {
          setLoading(false);
        }
      },
    );

    return () => {
      subscription.remove();
      hasUploadedRef.current = false;
    };
  }, [emitter, navigation]);

  //* ========== HANDLE CAPTURE ========== *//
  const handleCapture = async () => {
    LivenessModule.openLiveness('FRAME');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        <Text style={styles.desc}>
          Take a clear photo of your face to verify that you are a real person
          and check the liveness score.
        </Text>
        <View style={styles.imgWrapper}>
          <Image
            source={require('../../assets/images/liveness-person.png')}
            style={styles.img}
            resizeMode="contain"
          />
        </View>
        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          <View style={styles.listWrapper}>
            <Text style={styles.listItem}>
              1. Look straight into the camera with your full face clearly
              visible.
            </Text>
            <Text style={styles.listItem}>
              2. Keep your head centered and avoid tilting or turning.
            </Text>
            <Text style={styles.listItem}>
              3. Ensure proper lighting - avoid shadows, backlight, or extreme
              brightness.
            </Text>
            <Text style={styles.listItem}>
              4. Remove any accessories that cover your face, like sunglasses or
              masks.
            </Text>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <CustomButton
            title="Capture"
            onPress={handleCapture}
            style={{ width: '100%' }}
          />
        </View>
      </View>

      <LoadingOverlay visible={loading} />
    </SafeAreaView>
  );
};

export default Liveness;
