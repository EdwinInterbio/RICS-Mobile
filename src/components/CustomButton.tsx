import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import React from 'react';
import { COLORS, SIZES } from '../theme/theme';

type CustomButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
};

const CustomButton = ({
  title,
  onPress,
  disabled = false,
  style,
}: CustomButtonProps) => {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled, style]}
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: COLORS.white,
    fontSize: SIZES.md,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.6,
  },
});
