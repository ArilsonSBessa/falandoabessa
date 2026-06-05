import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { TileBackground } from '../../components/TileBackground';
import { TopBar } from '../../components/TopBar';
import { RetroButton } from '../../components/RetroButton';
import { retro, retroFonts } from '../../constants/retroTheme';
import { useResponsive } from '../../constants/responsive';
import { useAuth } from '../../hooks/useAuth';

const features = [
  { icon: '🌏', label: 'Explore o mundo inteiro' },
  { icon: '⚡', label: 'Conexões em tempo real' },
  { icon: '🎭', label: 'Escolha seu interesse' },
  { icon: '🔒', label: 'Totalmente anônimo' },
];

export default function Home() {
  const router = useRouter();
  const r = useResponsive();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace('/auth/login');
  };

  const S = StyleSheet.create({
    safe:   { flex: 1, backgroundColor: retro.laranja },
    screen: { flex: 1 },
    scroll: { alignItems: 'center', paddingBottom: r.s.x4 },

    logoWrap:  { alignItems: 'center', paddingTop: r.s.x2, marginBottom: r.s.xs },
    logoRing:  {
      width: r.logoSize, height: r.logoSize, borderRadius: r.logoSize / 2,
      backgroundColor: '#fff', borderWidth: 5, borderColor: retro.laranjaEscuro,
      overflow: 'hidden', alignItems: 'center', justifyContent: 'center',
      elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 0,
    },
    logoImg:   { width: r.logoSize - 10, height: r.logoSize - 10 },
    badge:     {
      marginTop: -14, backgroundColor: retro.laranjaEscuro,
      borderWidth: 3, borderColor: '#fff',
      paddingHorizontal: r.s.md, paddingVertical: r.s.xs + 2, elevation: 6, zIndex: 2,
    },
    badgeText: { fontFamily: retroFonts.pixel, fontSize: r.f.tiny, lineHeight: r.lh.tiny, color: retro.branco, letterSpacing: 1.5 },

    card: {
      marginTop: r.s.lg, backgroundColor: '#fff',
      borderWidth: r.bdrW, borderColor: retro.laranjaEscuro, padding: r.padCard,
      elevation: 7, shadowColor: '#000', shadowOffset: { width: 5, height: 5 }, shadowOpacity: 0.2, shadowRadius: 0,
      width: r.contentW,
    },
    cardTitle: { fontFamily: retroFonts.pixel, fontSize: r.f.md, lineHeight: r.lh.md, color: retro.laranjaEscuro, marginBottom: r.s.sm },
    cardSub:   { fontFamily: retroFonts.pixel, fontSize: r.f.tiny, lineHeight: r.lh.tiny, color: '#888' },

    divider: { flexDirection: 'row', gap: r.s.xs, marginVertical: r.s.md, width: r.contentW },
    divTile: { flex: 1, height: r.s.sm + 2, backgroundColor: 'rgba(255,255,255,0.3)' },

    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: r.s.sm, width: r.contentW, marginBottom: r.s.md },
    ftile: {
      width: r.tileW, backgroundColor: '#fff',
      borderWidth: r.bdrW, borderColor: retro.laranjaEscuro, padding: r.padCard,
      alignItems: 'center', gap: r.s.sm,
      elevation: 7, shadowColor: '#000', shadowOffset: { width: 5, height: 5 }, shadowOpacity: 0.2, shadowRadius: 0,
      position: 'relative', overflow: 'hidden',
    },
    ftileAccent: { position: 'absolute', top: 0, left: 0, right: 0, height: 4, backgroundColor: retro.laranjaEscuro },
    ficon:  { fontSize: r.f.xl + 4 },
    flabel: { fontFamily: retroFonts.pixel, fontSize: r.f.micro + 0.5, lineHeight: r.lh.micro + 2, color: retro.laranjaEscuro, letterSpacing: 0.3, textAlign: 'center' },

    btnGroup: { width: r.contentW },
    footer: { fontFamily: retroFonts.pixel, fontSize: r.f.micro, lineHeight: r.lh.micro, color: 'rgba(255,255,255,0.45)', letterSpacing: 2, marginTop: r.s.xl },
  });

  return (
    <SafeAreaView style={S.safe}>
      <TileBackground />
      <View style={S.screen}>
        <TopBar title="HOME" />
        <ScrollView contentContainerStyle={S.scroll} showsVerticalScrollIndicator={false}>
          <View style={S.logoWrap}>
            <View style={S.logoRing}>
              <Image source={require('../../assets/logo_bessa.png')} style={S.logoImg} resizeMode="contain" />
            </View>
            <View style={S.badge}>
              <Text style={S.badgeText}>★ FALANDO A BESSA ★</Text>
            </View>
          </View>
          <View style={S.card}>
            <Text style={S.cardTitle}>Olá, {(user?.username ?? 'Stranger').replace(/_/g, ' ')}! 👋</Text>
            <Text style={S.cardSub}>Pronto para se conectar com pessoas ao redor do mundo?</Text>
          </View>
          <View style={S.divider}>{Array.from({ length: 6 }).map((_, i) => <View key={i} style={S.divTile} />)}</View>
          <View style={S.grid}>
            {features.map((f, i) => (
              <View key={i} style={S.ftile}>
                <View style={S.ftileAccent} />
                <Text style={S.ficon}>{f.icon}</Text>
                <Text style={S.flabel}>{f.label}</Text>
              </View>
            ))}
          </View>
          <View style={S.btnGroup}>
            <RetroButton title="▶ COMEÇAR A CONVERSAR" onPress={() => router.push('/chat/select')} />
            <View style={{ height: r.s.sm }} />
            <RetroButton title="ℹ SOBRE O APP" onPress={() => router.push('/about')} variant="outline" />
            <View style={{ height: r.s.sm }} />
            <RetroButton title="⏻ SAIR" onPress={handleLogout} variant="ghost" />
          </View>
          <Text style={S.footer}>V 1.0.0 · FALANDO A BESSA · 2026</Text>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
