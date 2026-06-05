import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { retro, retroFonts } from '../constants/retroTheme';
import { useResponsive } from '../constants/responsive';

interface TopBarProps {
  title: string;
  onBack?: () => void;
  backLabel?: string;
  rightElement?: React.ReactNode;
}

export function TopBar({ title, onBack, backLabel = '◀ VOLTAR', rightElement }: TopBarProps) {
  const r = useResponsive();

  const S = StyleSheet.create({
    bar: {
      width: '100%',
      backgroundColor: '#FFFFFF',
      borderBottomWidth: r.bdrW,
      borderBottomColor: retro.laranjaEscuro,
      paddingHorizontal: r.s.lg,
      paddingVertical: r.s.sm + 2,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      elevation: 6,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.2,
      shadowRadius: 0,
      zIndex: 10,
      minHeight: r.topBarH,
    },
    backBtn: { minWidth: r.s.x4 + r.s.lg },
    backText: {
      fontFamily: retroFonts.pixel,
      fontSize: r.f.tiny,
      lineHeight: r.lh.tiny,
      color: retro.laranjaEscuro,
      letterSpacing: 0.5,
    },
    title: {
      fontFamily: retroFonts.pixel,
      fontSize: r.f.small,
      lineHeight: r.lh.small,
      color: retro.laranjaEscuro,
      letterSpacing: 1,
      textAlign: 'center',
      flex: 1,
    },
    spacer: { minWidth: r.s.x4 + r.s.lg },
  });

  return (
    <View style={S.bar}>
      {onBack ? (
        <TouchableOpacity onPress={onBack} style={S.backBtn}>
          <Text style={S.backText}>{backLabel}</Text>
        </TouchableOpacity>
      ) : (
        <View style={S.spacer} />
      )}
      <Text style={S.title} numberOfLines={1}>{title}</Text>
      {rightElement ? rightElement : <View style={S.spacer} />}
    </View>
  );
}
