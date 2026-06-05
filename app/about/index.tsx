import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { TileBackground } from '../../components/TileBackground';
import { TopBar } from '../../components/TopBar';
import { RetroButton } from '../../components/RetroButton';
import { retro, retroFonts } from '../../constants/retroTheme';
import { useResponsive } from '../../constants/responsive';

const sections = [
  { icon: '📱', title: 'O QUE É O FALANDO A BESSA', body: 'Falando a Bessa é um app que conecta pessoas de todo o mundo para conversas casuais e divertidas. Interface simples, experiência única de socialização online.' },
  { icon: '🔐', title: 'PRIVACIDADE', items: ['Não coletamos dados pessoais', 'Você pode sair a qualquer momento', 'Não armazenamos suas mensagens'] },
  { icon: '🌏', title: 'COMO FUNCIONA', items: ['1. Escolha um tópico (Filmes, Jogos, Séries)', '2. Seja conectado com alguém de igual interesse', '3. Converse livremente sobre o tema', '4. Não gostou? Encontre um novo parceiro'] },
  { icon: '⚡', title: 'RECURSOS', items: ['Chat em tempo real', 'Múltiplas categorias', 'Interface simples e intuitiva', 'Conexão rápida', 'Totalmente gratuito'] },
  { icon: '💻', title: 'DESENVOLVEDOR', body: 'Arilson Bessa da Silva — Desenvolvedor independente com paixão por criar soluções inovadoras. Formação em Desenvolvimento de Software, Excel Básico, Excel Avançado, Power BI, Manutenção de Computadores e atualmente lecionando Desenvolvimento Mobile e Técnico em Informática.' },
];

export default function About() {
  const router = useRouter();
  const r = useResponsive();

  const S = StyleSheet.create({
    safe:   { flex: 1, backgroundColor: retro.laranja },
    scroll: { alignItems: 'center', paddingBottom: r.s.x4 },
    heroBox: {
      width: r.contentW, marginTop: r.s.xl,
      backgroundColor: retro.laranjaEscuro, borderWidth: r.bdrW, borderColor: retro.sombra,
      padding: r.s.xl, alignItems: 'center',
      elevation: 7, shadowColor: '#000', shadowOffset: { width: 5, height: 5 }, shadowOpacity: 0.25, shadowRadius: 0,
    },
    heroIcon:  { fontSize: r.f.hero + 8, marginBottom: r.s.sm },
    heroTitle: { fontFamily: retroFonts.pixel, fontSize: r.f.xl,   lineHeight: r.lh.xl,   color: retro.branco,     marginBottom: r.s.sm },
    heroSub:   { fontFamily: retroFonts.pixel, fontSize: r.f.tiny, lineHeight: r.lh.tiny, color: retro.brancoMeio, textAlign: 'center' },

    divider: { flexDirection: 'row', gap: r.s.xs, marginVertical: r.s.md, width: r.contentW },
    divTile: { flex: 1, height: r.s.sm + 2, backgroundColor: 'rgba(255,255,255,0.3)' },

    card: {
      width: r.contentW, backgroundColor: '#fff',
      borderWidth: r.bdrW, borderColor: retro.laranjaEscuro, padding: r.padCard, marginBottom: r.s.sm,
      elevation: 6, shadowColor: '#000', shadowOffset: { width: 4, height: 4 }, shadowOpacity: 0.18, shadowRadius: 0,
    },
    cardHeader: { flexDirection: 'row', alignItems: 'center', gap: r.s.sm, marginBottom: r.s.sm },
    cardIcon:   { fontSize: r.f.xl },
    cardTitle:  { fontFamily: retroFonts.pixel, fontSize: r.f.base, lineHeight: r.lh.base, color: retro.laranjaEscuro, flex: 1 },
    cardBody:   { fontFamily: retroFonts.pixel, fontSize: r.f.tiny, lineHeight: r.lh.tiny, color: '#666', textAlign: 'justify' },
    cardItem:   { flexDirection: 'row', alignItems: 'flex-start', gap: r.s.sm, marginTop: r.s.sm },
    itemDot:    { width: 6, height: 6, backgroundColor: retro.laranjaEscuro, marginTop: 3 },

    versionBox: {
      width: r.contentW, backgroundColor: retro.laranjaEscuro,
      borderWidth: r.bdrW, borderColor: retro.sombra, padding: r.padCard, alignItems: 'center', marginBottom: r.s.md,
    },
    versionText: { fontFamily: retroFonts.pixel, fontSize: r.f.md,   lineHeight: r.lh.md,   color: retro.branco,     marginBottom: r.s.sm },
    versionSub:  { fontFamily: retroFonts.pixel, fontSize: r.f.tiny, lineHeight: r.lh.tiny, color: retro.brancoMeio },

    btnGroup: { width: r.contentW },
    footer: { fontFamily: retroFonts.pixel, fontSize: r.f.micro, lineHeight: r.lh.micro, color: 'rgba(255,255,255,0.45)', letterSpacing: 2, marginTop: r.s.xl },
  });

  return (
    <SafeAreaView style={S.safe}>
      <TileBackground />
      <TopBar title="SOBRE" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={S.scroll} showsVerticalScrollIndicator={false}>
        <View style={S.heroBox}>
          <Text style={S.heroIcon}>🎤</Text>
          <Text style={S.heroTitle}>FALANDO A BESSA</Text>
          <Text style={S.heroSub}>Inspirado no Omegle · Feito com ❤️ para conectar pessoas</Text>
        </View>
        <View style={S.divider}>{Array.from({ length: 6 }).map((_, i) => <View key={i} style={S.divTile} />)}</View>
        {sections.map((s, i) => (
          <View key={i} style={S.card}>
            <View style={S.cardHeader}>
              <Text style={S.cardIcon}>{s.icon}</Text>
              <Text style={S.cardTitle}>{s.title}</Text>
            </View>
            {s.body && <Text style={S.cardBody}>{s.body}</Text>}
            {s.items && s.items.map((item, j) => (
              <View key={j} style={S.cardItem}>
                <View style={S.itemDot} />
                <Text style={S.cardBody}>{item}</Text>
              </View>
            ))}
          </View>
        ))}
        <View style={S.divider}>{Array.from({ length: 6 }).map((_, i) => <View key={i} style={S.divTile} />)}</View>
        <View style={S.versionBox}>
          <Text style={S.versionText}>VERSÃO 1.0.0</Text>
          <Text style={S.versionSub}>2026 · FALANDO A BESSA</Text>
        </View>
        <View style={S.btnGroup}>
          <RetroButton title="◀ VOLTAR" onPress={() => router.back()} variant="outline" />
          <View style={{ height: r.s.sm }} />
          <RetroButton title="⏻ SAIR" onPress={() => router.replace('/auth/login')} variant="ghost" />
        </View>
        <Text style={S.footer}>FALANDO A BESSA · 2026</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
