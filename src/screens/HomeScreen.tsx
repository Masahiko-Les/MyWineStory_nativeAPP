import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { AppTextInput } from '../components/AppTextInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAuth } from '../hooks/useAuth';
import { uploadWineImage } from '../services/storageService';
import { generateTrivia } from '../services/triviaService';
import { createWineRecord } from '../services/wineService';

export const HomeScreen = (): React.JSX.Element => {
  const { user } = useAuth();
  const [wineName, setWineName] = useState<string>('');
  const [impression, setImpression] = useState<string>('');
  const [imageUri, setImageUri] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const pickImage = async (): Promise<void> => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('権限エラー', '画像を選択するには写真ライブラリへのアクセスが必要です。');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const resetForm = (): void => {
    setWineName('');
    setImpression('');
    setImageUri('');
    setErrorMessage('');
  };

  const handleSave = async (): Promise<void> => {
    const name = wineName.trim();

    if (!user?.uid) {
      setErrorMessage('ユーザー情報の取得に失敗しました。再ログインしてください。');
      return;
    }
    if (!name) {
      setErrorMessage('ワイン名は必須です。');
      return;
    }

    setErrorMessage('');
    setIsSaving(true);

    try {
      const imageUrl = imageUri ? await uploadWineImage(user.uid, imageUri) : '';
      const trivia = await generateTrivia(name);

      await createWineRecord({
        uid: user.uid,
        wineName: name,
        impression: impression.trim(),
        imageUrl,
        trivia,
      });

      resetForm();
      Alert.alert('保存完了', 'ワイン記録を保存しました。');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : '保存に失敗しました。');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>新しいワイン記録</Text>

      <AppTextInput
        label="ワイン名（必須）"
        value={wineName}
        onChangeText={setWineName}
        placeholder="例: シャトー・マルゴー"
      />

      <AppTextInput
        label="感想（任意）"
        value={impression}
        onChangeText={setImpression}
        multiline
        numberOfLines={4}
        style={styles.textArea}
        textAlignVertical="top"
        placeholder="香り・味わい・合わせた料理など"
      />

      <Pressable style={styles.imagePickerButton} onPress={pickImage}>
        <Text style={styles.imagePickerButtonText}>画像を選択</Text>
      </Pressable>

      {imageUri ? <Image source={{ uri: imageUri }} style={styles.preview} /> : null}

      {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

      <PrimaryButton title="保存する" onPress={handleSave} loading={isSaving} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 28,
    backgroundColor: '#faf7f6',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#7a2434',
    marginBottom: 16,
  },
  textArea: {
    minHeight: 100,
  },
  imagePickerButton: {
    borderRadius: 10,
    backgroundColor: '#f1e5e8',
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  imagePickerButtonText: {
    color: '#7a2434',
    fontWeight: '700',
  },
  preview: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#eee',
  },
  error: {
    color: '#c0392b',
    marginBottom: 12,
  },
});
