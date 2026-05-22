import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { COLORS } from '@/constants/colors';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  disabled?: boolean;
  style?: ViewStyle;
};

export function PrimaryButton({ title, onPress, variant = 'primary', disabled = false, style }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style
      ]}
    >
      <Text style={[styles.text, variant === 'outline' && styles.outlineText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center'
  },
  primary: {
    backgroundColor: COLORS.primary
  },
  secondary: {
    backgroundColor: COLORS.secondaryDark
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.primary
  },
  danger: {
    backgroundColor: COLORS.danger
  },
  disabled: {
    opacity: 0.55
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }]
  },
  text: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 15
  },
  outlineText: {
    color: COLORS.primaryDark
  }
});
