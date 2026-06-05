import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { TileBackground } from '../components/TileBackground';
import { TopBar } from '../components/TopBar';
import { RetroButton } from '../components/RetroButton';
import { retro, retroFonts } from '../constants/retroTheme';
import { useResponsive } from '../constants/responsive';

const categories = [
  { id: 'movies', name: 'FILMES',  description: 'Fale sobre lançamentos, clássicos\ne seus diretores favoritos', icon: '🎬', accent: retro.laranja,       tag: '# CINEMA'  },
  { id: 'games',  name: 'JOGOS',   description: 'RPG, FPS, indie — ache alguém\nque joga o mesmo que você',   icon: '👾', accent: retro.laranjaEscuro, tag: '# GAMES'   },
  { id: 'series', name: 'SÉRIES',  description: 'Spoilers liberados! Discuta\nfinais e cliffhangers',          icon: '📺', accent: retro.laranjaClaro,  tag: '# TV'      },
  { id: 'books',  name: 'LIVROS',  description: 'Literatura, ficção científica,\nfantasia e muito mais',       icon: '📚', accent: '#8B4400',           tag: '# LEITURA' },
];

export default function ChatSelect() {
  const router = useRouter();
  const r = useResponsive();
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
    setTimeout(() => { router.push(`/chat/room?category=${id}`); setSelected(null); }, 150);
  };

  const S = StyleSheet.create({
    safe:   { flex: 1, backgroundColor: retro.laranja },
    scroll: { alignItems: 'center', paddingBottom: r.s.x4 },

    headerBox: {
      width: r.contentW, marginTop: r.s.xl,
      backgroundColor: retro.laranjaEscuro, borderWidth: r.bdrW, borderColor: retro.sombra,
      padding: r.padCard, elevation: 7,
      shadowColor: '#000', shadowOffset: { width: 5, height: 5 }, shadowOpacity: 0.25, shadowRadius: 0,
    },
    headerTitle: { fontFamily: retroFonts.pixel, fontSize: r.f.md,   lineHeight: r.lh.md,   color: retro.branco,     marginBottom: r.s.sm },
    headerSub:   { fontFamily: retroFonts.pixel, fontSize: r.f.tiny, lineHeight: r.lh.tiny, color: retro.brancoMeio },

    tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: r.s.sm, marginTop: r.s.md, width: r.contentW },
    tag:     { paddingHorizontal: r.s.sm + 2, paddingVertical: r.s.xs + 1, borderWidth: 2, borderColor: 'rgba(255,255,255,0.4)' },
    tagText: { fontFamily: retroFonts.pixel, fontSize: r.f.tiny, lineHeight: r.lh.tiny, color: '#fff', letterSpacing: 0.5 },

    divider: { flexDirection: 'row', gap: r.s.xs, marginVertical: r.s.md, width: r.contentW },
    divTile: { flex: 1, height: r.s.sm + 2, backgroundColor: 'rgba(255,255,255,0.3)' },

    card: {
      width: r.contentW, backgroundColor: '#fff',
      borderWidth: r.bdrW, borderColor: retro.laranjaEscuro, marginBottom: r.s.md,
      elevation: 7, shadowColor: '#000', shadowOffset: { width: 5, height: 5 }, shadowOpacity: 0.22, shadowRadius: 0,
      overflow: 'hidden',
    },
    cardPressed: { transform: [{ translateX: 3 }, { translateY: 3 }], elevation: 2 },
    cardStripe:  { height: 5, width: '100%' },
    cardRow:     { flexDirection: 'row', alignItems: 'center', padding: r.padCard, gap: r.s.md },
    iconTile:    { width: r.s.x3 + r.s.md, height: r.s.x3 + r.s.md, borderWidth: 3, alignItems: 'center', justifyContent: 'center', backgroundColor: retro.branco },
    cardIcon:    { fontSize: r.f.xl + 8 },
    cardInfo:    { flex: 1, gap: r.s.sm },
    cardNameRow: { flexDirection: 'row', alignItems: 'center', gap: r.s.sm, flexWrap: 'wrap' },
    cardName:    { fontFamily: retroFonts.pixel, fontSize: r.f.md,   lineHeight: r.lh.md,   color: retro.laranjaEscuro },
    cardTag:     { paddingHorizontal: r.s.sm, paddingVertical: r.s.xs },
    cardTagText: { fontFamily: retroFonts.pixel, fontSize: r.f.micro, lineHeight: r.lh.micro, color: '#fff', letterSpacing: 0.5 },
    cardDesc:    { fontFamily: retroFonts.pixel, fontSize: r.f.tiny,  lineHeight: r.lh.tiny,  color: '#888' },
    cardArrow:   { fontFamily: retroFonts.pixel, fontSize: r.f.xl },
    cardBottom:  { flexDirection: 'row', height: 6 },
    cardBottomTile: { flex: 1 },

    btnGroup: { width: r.contentW },
    footer: { fontFamily: retroFonts.pixel, fontSize: r.f.micro, lineHeight: r.lh.micro, color: 'rgba(255,255,255,0.45)', letterSpacing: 2, marginTop: r.s.xl },
  });

  return (
    <SafeAreaView style={S.safe}>
      <TileBackground />
      <TopBar title="TÓPICOS" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={S.scroll} showsVerticalScrollIndicator={false}>
        <View style={S.headerBox}>
          <Text style={S.headerTitle}>🎯 ESCOLHA UM TÓPICO</Text>
          <Text style={S.headerSub}>Você será conectado com alguém{'\n'}que compartilha o mesmo interesse</Text>
        </View>
        <View style={S.tagRow}>
          {categories.map((c) => (
            <TouchableOpacity key={c.id} style={[S.tag, { backgroundColor: c.accent }]} onPress={() => handleSelect(c.id)}>
              <Text style={S.tagText}>{c.tag}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={S.divider}>{Array.from({ length: 8 }).map((_, i) => <View key={i} style={S.divTile} />)}</View>
        {categories.map((cat) => (
          <TouchableOpacity key={cat.id} style={[S.card, selected === cat.id && S.cardPressed]} onPress={() => handleSelect(cat.id)} activeOpacity={0.85}>
            <View style={[S.cardStripe, { backgroundColor: cat.accent }]} />
            <View style={S.cardRow}>
              <View style={[S.iconTile, { borderColor: cat.accent }]}>
                <Text style={S.cardIcon}>{cat.icon}</Text>
              </View>
              <View style={S.cardInfo}>
                <View style={S.cardNameRow}>
                  <Text style={S.cardName}>{cat.name}</Text>
                  <View style={[S.cardTag, { backgroundColor: cat.accent }]}>
                    <Text style={S.cardTagText}>{cat.tag}</Text>
                  </View>
                </View>
                <Text style={S.cardDesc}>{cat.description}</Text>
              </View>
              <Text style={[S.cardArrow, { color: cat.accent }]}>▶</Text>
            </View>
            <View style={S.cardBottom}>
              {Array.from({ length: 12 }).map((_, i) => (
                <View key={i} style={[S.cardBottomTile, { backgroundColor: cat.accent, opacity: i % 2 === 0 ? 0.3 : 0.1 }]} />
              ))}
            </View>
          </TouchableOpacity>
        ))}
        <View style={S.divider}>{Array.from({ length: 8 }).map((_, i) => <View key={i} style={S.divTile} />)}</View>
        <View style={S.btnGroup}>
          <RetroButton title="◀ VOLTAR" onPress={() => router.back()} variant="ghost" />
          <View style={{ height: r.s.sm }} />
          <RetroButton title="⏻ SAIR" onPress={() => router.replace('/auth/login')} variant="ghost" />
        </View>
        <Text style={S.footer}>FALANDO A BESSA · 2026</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
