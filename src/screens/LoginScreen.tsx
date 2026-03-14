import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppTextInput } from '../components/AppTextInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { loginWithEmail } from '../services/authService';
import { AuthStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

const isValidEmail = (value: string): boolean => /^\S+@\S+\.\S+$/.test(value);

export const LoginScreen = ({ navigation }: Props): React.JSX.Element => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleLogin = async (): Promise<void> => {
    if (!isValidEmail(email.trim())) {
      setErrorMessage('有効なメールアドレスを入力してください。');
      return;
    }
    if (password.length < 6) {
      setErrorMessage('パスワードは6文字以上で入力してください。');
      return;
    }

    setErrorMessage('');
    setLoading(true);

    try {
      await loginWithEmail(email.trim(), password);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'ログインに失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MyWineStory</Text>
      <Text style={styles.subtitle}>飲んだワインを、やさしく記録しよう。</Text>

      <AppTextInput
        label="メールアドレス"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <AppTextInput
        label="パスワード"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
      />

      {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

      <PrimaryButton title="ログイン" onPress={handleLogin} loading={loading} />

      <Pressable onPress={() => navigation.navigate('Register')} style={styles.linkButton}>
        <Text style={styles.linkText}>アカウントをお持ちでない方はこちら</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#faf7f6',
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#7a2434',
    marginBottom: 8,
  },
  subtitle: {
    color: '#4f4f4f',
    marginBottom: 24,
  },
  error: {
    color: '#c0392b',
    marginBottom: 12,
  },
  linkButton: {
    marginTop: 14,
    alignItems: 'center',
  },
  linkText: {
    color: '#7a2434',
    fontWeight: '600',
  },
});
