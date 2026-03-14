import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { LoadingView } from '../components/LoadingView';
import { WineCard } from '../components/WineCard';
import { useAuth } from '../hooks/useAuth';
import { fetchWineRecordsByUid } from '../services/wineService';
import { RootStackParamList } from '../types/navigation';
import { WineRecord } from '../types/wine';

export const HistoryScreen = (): React.JSX.Element => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user } = useAuth();

  const [records, setRecords] = useState<WineRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const loadRecords = useCallback(async () => {
    if (!user?.uid) {
      setRecords([]);
      setLoading(false);
      return;
    }

    try {
      setErrorMessage('');
      const fetched = await fetchWineRecordsByUid(user.uid);
      setRecords(fetched);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : '履歴取得に失敗しました。');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user?.uid]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      void loadRecords();
    }, [loadRecords]),
  );

  const onRefresh = (): void => {
    setRefreshing(true);
    void loadRecords();
  };

  if (loading) {
    return <LoadingView message="履歴を読み込み中..." />;
  }

  return (
    <View style={styles.container}>
      {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

      {records.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>まだワイン記録がありません</Text>
          <Text style={styles.emptyText}>ホームから最初の1本を記録してみましょう。</Text>
        </View>
      ) : (
        <FlatList
          data={records}
          keyExtractor={(item) => item.id}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          renderItem={({ item }) => (
            <WineCard record={item} onPress={() => navigation.navigate('Detail', { record: item })} />
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf7f6',
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  listContent: {
    paddingBottom: 14,
  },
  error: {
    color: '#c0392b',
    marginBottom: 10,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});
