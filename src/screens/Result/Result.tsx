import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { styles } from './styles';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../../components/CustomButton';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@react-native-vector-icons/ionicons';

type ResultRouteProp = RouteProp<RootStackParamList, 'Result'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Result'>;

type TabType = 'liveness' | 'json';

const Result = () => {
  const route = useRoute<ResultRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { data } = route.params;
  const [activeTab, setActiveTab] = useState<TabType>('liveness');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <Text style={styles.title}>Result</Text>
        <Text style={styles.subTitle}>Check below to view the results.</Text>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'liveness' && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab('liveness')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'liveness' && styles.tabTextActive,
              ]}
            >
              Liveness Result
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'json' && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab('json')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'json' && styles.tabTextActive,
              ]}
            >
              JSON Result
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView contentContainerStyle={styles.content} style={{ flex: 1 }}>
          {activeTab === 'liveness' ? (
            <View>
              <ResultItem
                title="Liveness Check"
                status={data?.data?.liveness?.isReal ? 'Passed' : 'Failed'}
              />
            </View>
          ) : (
            <Text style={styles.jsonText}>{JSON.stringify(data, null, 2)}</Text>
          )}
        </ScrollView>

        {/* Bottom Button */}
        <View style={styles.bottomAction}>
          <CustomButton
            title="Back to Home"
            onPress={() => navigation.navigate('Home')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Result;

/* ========== COMPONENT KECIL ========== */

const ResultItem = ({
  title,
  status,
}: {
  title: string;
  status: 'Passed' | 'Failed';
}) => {
  const isPassed = status === 'Passed';

  return (
    <View style={styles.resultItem}>
      <Text style={styles.resultTitle}>{title}</Text>
      <View style={styles.resultWrapper}>
        {isPassed ? (
          <Ionicons name="checkmark-circle-outline" size={25} color="#16A34A" />
        ) : (
          <Ionicons name="close-circle-outline" size={25} color="#DC2626" />
        )}
        <Text style={styles.resultStatus}>{status}</Text>
      </View>
    </View>
  );
};
