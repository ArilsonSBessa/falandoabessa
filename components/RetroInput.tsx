import React, { useState } from 'react';
import { View, Text, TextInput, TextInputProps, StyleSheet } from 'react-native';
import { retro, retroFonts } from '../constants/retroTheme';
import { useResponsive } from '../constants/responsive';

interface RetroInputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export function RetroInput({ label, error, style, ...props }: RetroInputProps) {
  const [focused, setFocused] = useState(false);
  const r = useResponsive();

  const S = StyleSheet.create({
    wrapper: { marginBottom: r.s.md, width: '100%' },
    label: {
      fontFamily: retroFonts.pixel,
      fontSize: r.f.tiny,
      lineHeight: r.lh.tiny,
      color: retro.branco,
      marginBottom: r.s.sm,
      letterSpacing: 1,
      textTransform: 'uppercase',
    },
    input: {
      width: '100%',
      backgroundColor: retro.branco,
      borderWidth: r.bdrW,
      borderColor: retro.laranjaEscuro,
      paddingHorizontal: r.s.md,
      paddingVertical: r.s.sm + 2,
      fontFamily: retroFonts.pixel,
      fontSize: r.f.base,
      lineHeight: r.lh.base,
      color: retro.textEscuro,
      minHeight: r.sendBtnSz,  // reutiliza altura equivalente ao botão send
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 3, height: 3 },
      shadowOpacity: 0.2,
      shadowRadius: 0,
    },
    inputFocused: {
      borderColor: retro.laranjaClaro,
      backgroundColor: '#FFFDF8',
    },
    inputError: { borderColor: retro.vermelho },
    error: {
      fontFamily: retroFonts.pixel,
      fontSize: r.f.tiny,
      lineHeight: r.lh.tiny,
      color: retro.vermelho,
      marginTop: r.s.xs,
    },
  });

  return (
    <View style={S.wrapper}>
      {label && <Text style={S.label}>{label}</Text>}
      <TextInput
        style={[S.input, focused && S.inputFocused, error ? S.inputError : null, style]}
        placeholderTextColor={retro.textClaro}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      />
      {error && <Text style={S.error}>{error}</Text>}
    </View>
  );
}
