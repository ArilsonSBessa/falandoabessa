import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  SafeAreaView, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { TileBackground } from '../../components/TileBackground';
import { TopBar } from '../../components/TopBar';
import { RetroButton } from '../../components/RetroButton';
import { RetroInput } from '../../components/RetroInput';
import { retro, retroFonts } from '../../constants/retroTheme';
import { useResponsive } from '../../constants/responsive';
import { useAuth } from '../../hooks/useAuth';

export default function Register() {
  const router = useRouter();
  const r = useResponsive();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) { Alert.alert('Erro', 'Preencha todos os campos.'); return; }
    if (password !== confirmPassword) { Alert.alert('Erro', 'As senhas não coincidem.'); return; }
    if (password.length < 6) { Alert.alert('Erro', 'A senha deve ter pelo menos 6 caracteres.'); return; }
    setLoading(true);
    try {
      const username = name.trim().replace(/\s+/g, '_');
      const success = await register(username, email.trim().toLowerCase(), password);
      if (success) {
        router.replace('/home');
      } else {
        Alert.alert('Erro', 'Não foi possível criar a conta.');
      }
    } catch (error: any) {
      Alert.alert('Erro', error?.message || 'Falha ao conectar ao servidor.');
    } finally {
      setLoading(false);
    }
  };

  const S = StyleSheet.create({
    safe:   { flex: 1, backgroundColor: retro.laranja },
    scroll: { alignItems: 'center', paddingBottom: r.s.x4 },
    headerBox: {
      width: r.contentW, marginTop: r.s.x2, marginBottom: r.s.xs,
      backgroundColor: retro.laranjaEscuro, borderWidth: r.bdrW, borderColor: retro.sombra,
      padding: r.padCard, elevation: 7,
      shadowColor: '#000', shadowOffset: { width: 5, height: 5 }, shadowOpacity: 0.25, shadowRadius: 0,
    },
    headerTitle: { fontFamily: retroFonts.pixel, fontSize: r.f.lg, lineHeight: r.lh.lg, color: retro.branco, marginBottom: r.s.sm },
    headerSub:   { fontFamily: retroFonts.pixel, fontSize: r.f.tiny, lineHeight: r.lh.tiny, color: retro.brancoMeio },
    formCard: {
      width: r.contentW, marginTop: r.s.lg, backgroundColor: '#fff',
      borderWidth: r.bdrW, borderColor: retro.laranjaEscuro, padding: r.padCard,
      elevation: 7, shadowColor: '#000', shadowOffset: { width: 5, height: 5 }, shadowOpacity: 0.2, shadowRadius: 0,
    },
    divider: { flexDirection: 'row', gap: r.s.xs, marginVertical: r.s.md, width: r.contentW },
    divTile: { flex: 1, height: r.s.sm + 2, backgroundColor: 'rgba(255,255,255,0.3)' },
    btnGroup: { width: r.contentW },
    footer: {
      fontFamily: retroFonts.pixel, fontSize: r.f.micro, lineHeight: r.lh.micro,
      color: 'rgba(255,255,255,0.45)', letterSpacing: 2, marginTop: r.s.xl,
    },
  });

  return (
    <SafeAreaView style={S.safe}>
      <TileBackground />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={Platform.OS === 'android' ? -85 : 0}>
        <TopBar title="REGISTRO" onBack={() => router.back()} />
        <ScrollView contentContainerStyle={S.scroll} showsVerticalScrollIndicator={false}>
          <View style={S.headerBox}>
            <Text style={S.headerTitle}>✦ CRIAR CONTA</Text>
            <Text style={S.headerSub}>Junte-se ao Falando a Bessa!</Text>
          </View>
          <View style={S.formCard}>
            <RetroInput label="NOME" value={name} onChangeText={setName} placeholder="Seu nome de usuário" />
            <RetroInput label="EMAIL" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholder="seu@email.com" />
            <RetroInput label="SENHA" value={password} onChangeText={setPassword} secureTextEntry placeholder="••••••••" />
            <RetroInput label="CONFIRMAR SENHA" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry placeholder="••••••••" />
          </View>
          <View style={S.divider}>{Array.from({ length: 8 }).map((_, i) => <View key={i} style={S.divTile} />)}</View>
          <View style={S.btnGroup}>
            <RetroButton title={loading ? '⏳ REGISTRANDO...' : '✦ REGISTRAR'} onPress={handleRegister} disabled={loading} />
            <View style={{ height: r.s.sm }} />
            <RetroButton title="▶ JÁ TENHO CONTA" onPress={() => router.push('/auth/login')} variant="outline" />
            <View style={{ height: r.s.sm }} />
            <RetroButton title="◀ VOLTAR" onPress={() => router.back()} variant="ghost" />
          </View>
          <Text style={S.footer}>FALANDO A BESSA · 2026</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
