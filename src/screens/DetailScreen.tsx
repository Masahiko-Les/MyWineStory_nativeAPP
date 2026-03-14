import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { formatDateTime } from '../lib/date';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export const DetailScreen = ({ route }: Props): React.JSX.Element => {
  const { record } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {record.imageUrl ? (
        <Image source={{ uri: record.imageUrl }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholderImage]}>
          <Text style={styles.placeholderText}>画像は登録されていません</Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.label}>ワイン名</Text>
        <Text style={styles.value}>{record.wineName || '未入力'}</Text>

        <Text style={styles.label}>感想</Text>
        <Text style={styles.value}>{record.impression || '未入力'}</Text>

        <Text style={styles.label}>雑学</Text>
        <Text style={styles.value}>{record.trivia || '未生成'}</Text>

        <Text style={styles.label}>登録日時</Text>
        <Text style={styles.value}>{formatDateTime(record.createdAt)}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf7f6',
  },
  content: {
    padding: 14,
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    backgroundColor: '#efefef',
    marginBottom: 14,
  },
  placeholderImage: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#767676',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
  },
  label: {
    color: '#7a2434',
    fontSize: 13,
    marginTop: 12,
    marginBottom: 4,
    fontWeight: '700',
  },
  value: {
    color: '#2d2d2d',
    lineHeight: 22,
  },
});
