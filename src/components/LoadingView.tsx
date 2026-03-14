import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

type LoadingViewProps = {
  message?: string;
};

export const LoadingView = ({ message = '読み込み中...' }: LoadingViewProps): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#7a2434" />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#faf7f6',
    padding: 16,
  },
  message: {
    marginTop: 12,
    color: '#3d3d3d',
    fontSize: 14,
  },
});
