import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

type AppTextInputProps = TextInputProps & {
  label: string;
};

export const AppTextInput = ({ label, style, ...props }: AppTextInputProps): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={[styles.input, style]} placeholderTextColor="#8e8e8e" {...props} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    color: '#2f2f2f',
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d6d6d6',
    borderRadius: 10,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1f1f1f',
  },
});
