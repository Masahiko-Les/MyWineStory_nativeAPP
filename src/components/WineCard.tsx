import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { formatDateTime } from '../lib/date';
import { WineRecord } from '../types/wine';

type WineCardProps = {
  record: WineRecord;
  onPress: () => void;
};

const cutText = (text: string, maxLength: number): string => {
  if (!text) {
    return '';
  }
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
};

export const WineCard = ({ record, onPress }: WineCardProps): React.JSX.Element => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {record.imageUrl ? (
        <Image source={{ uri: record.imageUrl }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholderImage]}>
          <Text style={styles.placeholderText}>No Image</Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.wineName}>{record.wineName}</Text>
        <Text style={styles.text}>感想: {cutText(record.impression, 35) || '未入力'}</Text>
        <Text style={styles.text}>雑学: {cutText(record.trivia, 35) || '未生成'}</Text>
        <Text style={styles.date}>{formatDateTime(record.createdAt)}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  image: {
    width: 86,
    height: 86,
    borderRadius: 10,
    backgroundColor: '#f1f1f1',
  },
  placeholderImage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: '#8f8f8f',
    fontSize: 12,
  },
  content: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'space-between',
  },
  wineName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212121',
  },
  text: {
    marginTop: 4,
    color: '#4f4f4f',
    fontSize: 13,
  },
  date: {
    marginTop: 8,
    color: '#777',
    fontSize: 12,
  },
});
