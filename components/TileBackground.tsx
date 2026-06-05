import React, { useMemo } from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { retro } from '../constants/retroTheme';

const TILE = 60;

export function TileBackground() {
  const { width, height } = useWindowDimensions();

  const lines = useMemo(() => {
    const h: number[] = [];
    const v: number[] = [];
    for (let y = 0; y <= height; y += TILE) h.push(y);
    for (let x = 0; x <= width;  x += TILE) v.push(x);
    return { h, v };
  }, [width, height]);

  return (
    <View style={styles.bg}>
      {lines.h.map((y) => (
        <View key={`h${y}`} style={[styles.lineH, { top: y }]} />
      ))}
      {lines.v.map((x) => (
        <View key={`v${x}`} style={[styles.lineV, { left: x }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: retro.laranja,
    overflow: 'hidden',
  },
  lineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  lineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
});
