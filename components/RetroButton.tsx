import React from 'react';
import { TouchableOpacity, Text, ViewStyle } from 'react-native';
import { retro, makeButtonStyles } from '../constants/retroTheme';
import { useResponsive } from '../constants/responsive';

interface RetroButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'ghost' | 'danger';
  disabled?: boolean;
  style?: ViewStyle;
}

export function RetroButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
}: RetroButtonProps) {
  const r = useResponsive();
  const S = makeButtonStyles(r);

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
      style={[S.base, S[variant], disabled && S.disabled, style]}
    >
      <Text style={[S.text, S[`${variant}Text` as keyof typeof S] as any]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
