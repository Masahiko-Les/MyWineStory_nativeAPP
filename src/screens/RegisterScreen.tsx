import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppTextInput } from '../components/AppTextInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { registerWithEmail } from '../services/authService';
import { AuthStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

const isValidEmail = (value: string): boolean => /^\S+@\S+\.\S+$/.test(value);

export const RegisterScreen = ({ navigation }: Props): React.JSX.Element => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleRegister = async (): Promise<void> => {
    if (!isValidEmail(email.trim())) {
      setErrorMessage('有効なメールアドレスを入力してください。');
      return;
    }
    if (password.length < 6) {
      setErrorMessage('パスワードは6文字以上で入力してください。');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('確認用パスワードが一致しません。');
      return;
    }

    setErrorMessage('');
    setLoading(true);

    try {
      await registerWithEmail(email.trim(), password);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : '新規登録に失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>新規登録</Text>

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
      <AppTextInput
        label="確認用パスワード"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        autoCapitalize="none"
      />

      {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

      <PrimaryButton title="新規登録" onPress={handleRegister} loading={loading} />

      <Pressable onPress={() => navigation.navigate('Login')} style={styles.linkButton}>
        <Text style={styles.linkText}>ログイン画面へ戻る</Text>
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
    fontSize: 28,
    fontWeight: '800',
    color: '#7a2434',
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
