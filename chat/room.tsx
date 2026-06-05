import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity,
  StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { TileBackground } from '../components/TileBackground';
import { TopBar } from '../components/TopBar';
import { retro, retroFonts } from '../constants/retroTheme';
import { useResponsive } from '../constants/responsive';
import { useChat } from '../hooks/useChat';

const catMap: Record<string, { name: string; icon: string; tag: string }> = {
  movies: { name: 'FILMES', icon: '🎬', tag: '# CINEMA'  },
  games:  { name: 'JOGOS',  icon: '👾', tag: '# GAMES'   },
  series: { name: 'SÉRIES', icon: '📺', tag: '# TV'      },
  books:  { name: 'LIVROS', icon: '📚', tag: '# LEITURA' },
};

export default function ChatRoom() {
  const router = useRouter();
  const r = useResponsive();
  const { category } = useLocalSearchParams<{ category: string }>();
  const cat = catMap[category || 'movies'] ?? catMap['movies'];
  const [inputText, setInput] = useState('');
  const flatListRef = useRef<FlatList>(null);
  const { messages, isConnected, isMatching, partnerName, sendMessage, findNewPartner } = useChat(category || 'movies');

  useEffect(() => {
    if (messages.length > 0) setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 50);
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText.trim());
    setInput('');
  };

  const statusColor = isConnected ? '#2ECC40' : isMatching ? retro.laranjaClaro : '#aaa';
  const statusLabel = isConnected ? `CONECTADO COM ${partnerName.toUpperCase()}` : isMatching ? 'PROCURANDO PARCEIRO...' : 'AGUARDANDO';

  const S = StyleSheet.create({
    safe: { flex: 1, backgroundColor: retro.laranja },

    statusBar: {
      flexDirection: 'row', alignItems: 'center',
      paddingHorizontal: r.s.md, paddingVertical: r.s.sm,
      borderBottomWidth: 3, borderBottomColor: retro.laranjaEscuro, gap: r.s.sm,
    },
    statusOn:   { backgroundColor: retro.branco },
    statusWait: { backgroundColor: '#FFF3E0' },
    statusOff:  { backgroundColor: retro.brancoMeio },
    statusDot:  { width: 8, height: 8, borderRadius: 4 },
    statusText: { fontFamily: retroFonts.pixel, fontSize: r.f.tiny, lineHeight: r.lh.tiny, color: retro.laranjaEscuro, flex: 1, letterSpacing: 0.3 },
    newBtn:     { backgroundColor: retro.laranjaEscuro, paddingHorizontal: r.s.sm, paddingVertical: r.s.xs, borderWidth: 2, borderColor: retro.sombra },
    newBtnText: { fontFamily: retroFonts.pixel, fontSize: r.f.micro + 0.5, lineHeight: r.lh.micro + 2, color: retro.branco },
    matchingAnim: { paddingHorizontal: r.s.xs },
    matchingDots: { fontFamily: retroFonts.pixel, fontSize: r.f.base, lineHeight: r.lh.base, color: retro.laranjaClaro },

    catTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: retro.laranjaEscuro, paddingHorizontal: r.s.md, paddingVertical: r.s.xs + 1, gap: r.s.sm },
    catTagText: { fontFamily: retroFonts.pixel, fontSize: r.f.tiny, lineHeight: r.lh.tiny, color: 'rgba(255,255,255,0.7)', letterSpacing: 1 },
    catTagDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.4)' },

    list: { flex: 1 },
    listContent: { padding: r.s.md, gap: r.s.sm, paddingBottom: r.s.sm },
    listEmpty: { flexGrow: 1, justifyContent: 'center' },

    emptyWrap:  { alignItems: 'center', padding: r.s.x3 },
    emptyIcon:  { fontSize: r.f.hero + 20, marginBottom: r.s.md },
    emptyTitle: { fontFamily: retroFonts.pixel, fontSize: r.f.md,   lineHeight: r.lh.md,   color: 'rgba(255,255,255,0.75)', textAlign: 'center', marginBottom: r.s.md },
    emptySub:   { fontFamily: retroFonts.pixel, fontSize: r.f.tiny, lineHeight: r.lh.tiny, color: 'rgba(255,255,255,0.45)', textAlign: 'center' },

    bubbleWrap:      { flexDirection: 'row', alignItems: 'flex-end', gap: r.s.sm, marginBottom: r.s.xs },
    bubbleWrapRight: { justifyContent: 'flex-end' },
    bubbleWrapLeft:  { justifyContent: 'flex-start' },
    avatarTile: { width: r.avatarSz, height: r.avatarSz, borderWidth: 2, borderColor: retro.branco, backgroundColor: retro.laranjaEscuro, alignItems: 'center', justifyContent: 'center' },
    avatarText: { fontFamily: retroFonts.pixel, fontSize: r.f.base, lineHeight: r.lh.base, color: retro.branco },

    bubble:        { maxWidth: r.bubbleMax as any, padding: r.s.sm + 2, borderWidth: 3, elevation: 4, shadowColor: '#000', shadowOffset: { width: 3, height: 3 }, shadowOpacity: 0.2, shadowRadius: 0 },
    bubbleUser:    { backgroundColor: retro.laranjaEscuro, borderColor: retro.sombra },
    bubblePartner: { backgroundColor: '#fff', borderColor: retro.laranjaEscuro },
    bubbleName:    { fontFamily: retroFonts.pixel, fontSize: r.f.micro + 0.5, lineHeight: r.lh.micro + 2, color: retro.laranjaEscuro, marginBottom: r.s.xs },
    bubbleText:    { fontFamily: retroFonts.pixel, fontSize: r.f.base, lineHeight: r.lh.base },
    bubbleTextUser:    { color: retro.branco },
    bubbleTextPartner: { color: retro.textEscuro },
    bubbleTime:        { fontFamily: retroFonts.pixel, fontSize: r.f.micro, lineHeight: r.lh.micro, marginTop: r.s.xs },
    bubbleTimeUser:    { color: retro.brancoMeio, textAlign: 'right' },
    bubbleTimePartner: { color: '#bbb' },

    inputArea: { flexDirection: 'row', alignItems: 'flex-end', backgroundColor: '#fff', borderTopWidth: 4, borderTopColor: retro.laranjaEscuro, padding: r.s.sm, gap: r.s.sm },
    input: {
      flex: 1, backgroundColor: retro.branco, borderWidth: 3, borderColor: retro.laranjaEscuro,
      paddingHorizontal: r.s.sm + 2, paddingVertical: r.s.sm,
      fontFamily: retroFonts.pixel, fontSize: r.f.base, lineHeight: r.lh.base,
      color: retro.textEscuro, maxHeight: 80,
    },
    inputDisabled: { opacity: 0.5, borderColor: '#ccc' },
    sendBtn: { width: r.sendBtnSz, height: r.sendBtnSz, backgroundColor: retro.laranjaEscuro, borderWidth: 3, borderColor: retro.sombra, alignItems: 'center', justifyContent: 'center', elevation: 5 },
    sendBtnDisabled: { opacity: 0.35 },
    sendIcon: { fontFamily: retroFonts.pixel, fontSize: r.f.lg, lineHeight: r.lh.lg, color: retro.branco },

    bottomBar: { flexDirection: 'row', gap: r.s.sm, paddingHorizontal: r.s.sm, paddingVertical: r.s.sm, backgroundColor: retro.laranjaEscuro, borderTopWidth: 3, borderTopColor: retro.sombra },
    bottomBtnNew:  { flex: 2, paddingVertical: r.s.sm, alignItems: 'center', borderWidth: 2, borderColor: 'rgba(255,255,255,0.4)', backgroundColor: 'rgba(255,255,255,0.1)' },
    bottomBtnExit: { flex: 1, paddingVertical: r.s.sm, alignItems: 'center', borderWidth: 2, borderColor: 'rgba(255,255,255,0.5)', backgroundColor: 'transparent' },
    bottomBtnText: { fontFamily: retroFonts.pixel, fontSize: r.f.small, lineHeight: r.lh.small, color: retro.branco, letterSpacing: 0.3 },
  });

  return (
    <SafeAreaView style={S.safe}>
      <TileBackground />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={Platform.OS === 'android' ? -85 : 0}>
        <TopBar title={`${cat.icon}  ${cat.name}`} onBack={() => router.back()} backLabel="◀ SAIR" />
        <View style={[S.statusBar, isConnected ? S.statusOn : isMatching ? S.statusWait : S.statusOff]}>
          <View style={[S.statusDot, { backgroundColor: statusColor }]} />
          <Text style={S.statusText} numberOfLines={1}>{statusLabel}</Text>
          {isConnected && <TouchableOpacity style={S.newBtn} onPress={findNewPartner}><Text style={S.newBtnText}>🔄 NOVO</Text></TouchableOpacity>}
          {isMatching  && <View style={S.matchingAnim}><Text style={S.matchingDots}>• • •</Text></View>}
        </View>
        <View style={S.catTag}>
          <Text style={S.catTagText}>{cat.tag}</Text>
          <View style={S.catTagDot} />
          <Text style={S.catTagText}>{messages.length} MSG</Text>
        </View>
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          style={S.list}
          contentContainerStyle={[S.listContent, messages.length === 0 && S.listEmpty]}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={S.emptyWrap}>
              <Text style={S.emptyIcon}>{cat.icon}</Text>
              <Text style={S.emptyTitle}>{isMatching ? 'BUSCANDO\nPARCEIRO...' : 'PRONTO\nPARA CHAT'}</Text>
              <Text style={S.emptySub}>{isMatching ? 'Aguarde enquanto procuramos\nalguém com o mesmo interesse' : 'As mensagens aparecerão\naqui assim que conectar'}</Text>
            </View>
          }
          renderItem={({ item }) => {
            const isUser = item.isUser;
            return (
              <View style={[S.bubbleWrap, isUser ? S.bubbleWrapRight : S.bubbleWrapLeft]}>
                {!isUser && <View style={S.avatarTile}><Text style={S.avatarText}>{partnerName.charAt(0).toUpperCase()}</Text></View>}
                <View style={[S.bubble, isUser ? S.bubbleUser : S.bubblePartner]}>
                  {!isUser && <Text style={S.bubbleName}>{item.UserName}</Text>}
                  <Text style={[S.bubbleText, isUser ? S.bubbleTextUser : S.bubbleTextPartner]}>{item.text}</Text>
                  <Text style={[S.bubbleTime, isUser ? S.bubbleTimeUser : S.bubbleTimePartner]}>
                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </View>
              </View>
            );
          }}
        />
        <View style={S.inputArea}>
          <TextInput
            style={[S.input, !isConnected && S.inputDisabled]}
            value={inputText} onChangeText={setInput}
            placeholder={isConnected ? 'Digite sua mensagem...' : isMatching ? 'Aguardando conexão...' : 'Sem conexão'}
            placeholderTextColor={retro.textClaro}
            multiline maxLength={500} editable={isConnected}
            onSubmitEditing={handleSend} blurOnSubmit={false}
          />
          <TouchableOpacity style={[S.sendBtn, (!isConnected || !inputText.trim()) && S.sendBtnDisabled]} onPress={handleSend} disabled={!isConnected || !inputText.trim()}>
            <Text style={S.sendIcon}>▶</Text>
          </TouchableOpacity>
        </View>
        <View style={S.bottomBar}>
          <TouchableOpacity style={S.bottomBtnNew} onPress={findNewPartner}><Text style={S.bottomBtnText}>🔄 NOVO PARCEIRO</Text></TouchableOpacity>
          <TouchableOpacity style={S.bottomBtnExit} onPress={() => router.replace('/auth/login')}><Text style={S.bottomBtnText}>⏻ SAIR</Text></TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
