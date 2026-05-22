import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { COLORS } from '@/constants/colors';

type Props = TextInputProps & {
  label: string;
};

export function AppTextField({ label, style, ...props }: Props) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={COLORS.mutedText}
        style={[styles.input, style]}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 8
  },
  label: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700'
  },
  input: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: COLORS.text,
    fontSize: 15
  }
});
