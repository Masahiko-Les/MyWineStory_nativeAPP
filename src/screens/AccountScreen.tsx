import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAuth } from '../hooks/useAuth';
import { logout } from '../services/authService';

export const AccountScreen = (): React.JSX.Element => {
  const { user } = useAuth();
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleLogout = async (): Promise<void> => {
    setErrorMessage('');
    setLoading(true);

    try {
      await logout();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'ログアウトに失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>アカウント</Text>
        <Text style={styles.label}>ログイン中のメールアドレス</Text>
        <Text style={styles.email}>{user?.email ?? 'メールアドレス不明'}</Text>

        {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

        <PrimaryButton title="ログアウト" onPress={handleLogout} loading={loading} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#faf7f6',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#7a2434',
    marginBottom: 16,
  },
  label: {
    color: '#666',
    fontSize: 13,
  },
  email: {
    marginTop: 4,
    marginBottom: 20,
    fontSize: 16,
    color: '#2f2f2f',
    fontWeight: '600',
  },
  error: {
    color: '#c0392b',
    marginBottom: 10,
  },
});
