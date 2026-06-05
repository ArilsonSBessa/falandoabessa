import React from 'react';
import {
  View, Text, Image, ScrollView, StyleSheet, SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { TileBackground } from '../components/TileBackground';
import { TopBar } from '../components/TopBar';
import { RetroButton } from '../components/RetroButton';
import { retro } from '../constants/retroTheme';

export default function Welcome() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <TileBackground />
      <View style={styles.screen}>
        <TopBar title="FALANDO A BESSA" showStatus />
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

          <View style={styles.logoWrap}>
            <View style={styles.logoRing}>
              <Image source={require('../assets/logo_bessa.png')} style={styles.logoImg} resizeMode="contain" />
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>★ FALANDO A BESSA ★</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Bem-vindo ao{'\n'}Falando a Bessa!</Text>
            <Text style={styles.cardSub}>Conecte-se com pessoas de todo o mundo para conversas casuais e divertidas</Text>
          </View>

          <View style={styles.divider}>
            {Array.from({ length: 8 }).map((_, i) => <View key={i} style={styles.divTile} />)}
          </View>

          <View style={styles.btnGroup}>
            <RetroButton title="▶ COMEÇAR" onPress={() => router.push('/auth/login')} />
            <View style={{ height: 10 }} />
            <RetroButton title="✦ REGISTRAR" onPress={() => router.push('/auth/register')} variant="outline" />
          </View>

          <Text style={styles.footer}>V 1.0.0 · 2026</Text>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: retro.laranja },
  screen: { flex: 1 },
  scroll: { alignItems: 'center', paddingBottom: 40 },
  logoWrap: { alignItems: 'center', paddingTop: 24, marginBottom: 4 },
  logoRing: {
    width: 190, height: 190, borderRadius: 95,
    backgroundColor: '#fff', borderWidth: 5, borderColor: retro.laranjaEscuro,
    overflow: 'hidden', alignItems: 'center', justifyContent: 'center',
    elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 0,
  },
  logoImg: { width: 180, height: 180 },
  badge: {
    marginTop: -14, backgroundColor: retro.laranjaEscuro,
    borderWidth: 3, borderColor: '#fff', paddingHorizontal: 14, paddingVertical: 6, elevation: 6, zIndex: 2,
  },
  badgeText: { fontFamily: 'PressStart2P_400Regular', fontSize: 6, color: retro.branco, letterSpacing: 1.5 },
  card: {
    marginHorizontal: 16, marginTop: 20, backgroundColor: '#fff',
    borderWidth: 4, borderColor: retro.laranjaEscuro, padding: 16,
    elevation: 7, shadowColor: '#000', shadowOffset: { width: 5, height: 5 }, shadowOpacity: 0.2, shadowRadius: 0, width: '92%',
  },
  cardLabel: { fontFamily: 'PressStart2P_400Regular', fontSize: 6, color: retro.laranja, marginBottom: 6, letterSpacing: 1 },
  cardTitle: { fontFamily: 'PressStart2P_400Regular', fontSize: 11, color: retro.laranjaEscuro, marginBottom: 8, lineHeight: 20 },
  cardSub: { fontFamily: 'PressStart2P_400Regular', fontSize: 6, color: '#888', lineHeight: 12 },
  divider: { flexDirection: 'row', gap: 4, marginVertical: 16, width: '92%' },
  divTile: { flex: 1, height: 10, backgroundColor: 'rgba(255,255,255,0.3)' },
  btnGroup: { width: '92%' },
  footer: { fontFamily: 'PressStart2P_400Regular', fontSize: 6, color: 'rgba(255,255,255,0.45)', letterSpacing: 2, marginTop: 24 },
});
