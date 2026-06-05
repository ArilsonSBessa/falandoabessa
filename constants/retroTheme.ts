/**
 * retroTheme.ts
 * Cores e helpers de estilo do tema retro.
 * Os estilos de botão agora são funções que recebem o hook responsive,
 * garantindo atualização a cada render quando a janela muda de tamanho.
 */

import { StyleSheet } from 'react-native';
import type { Responsive } from './responsive';

export const retro = {
  laranja:       '#E8640A',
  laranjaEscuro: '#C4500A',
  laranjaClaro:  '#F5832A',
  laranjaFundo:  '#D45A08',
  branco:        '#FFF8F0',
  brancoMeio:    '#FFE8D0',
  textEscuro:    '#5A2A00',
  textMedio:     '#8B4400',
  textClaro:     '#C87030',
  sombra:        '#7A3005',
  verde:         '#2ECC40',
  vermelho:      '#E53E3E',
} as const;

export const retroFonts = {
  pixel: 'PressStart2P_400Regular' as const,
};

/**
 * makeButtonStyles(r)
 * Gera estilos de botão responsivos a partir do hook useResponsive().
 * Chame dentro do componente após useResponsive().
 */
export function makeButtonStyles(r: Responsive) {
  return StyleSheet.create({
    base: {
      width: '100%',
      paddingVertical: r.padBtn,
      paddingHorizontal: r.s.xl,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: r.bdrW,
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: { width: 4, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 0,
    },
    primary:   { backgroundColor: retro.laranjaEscuro, borderColor: retro.sombra },
    outline:   { backgroundColor: retro.branco, borderColor: retro.laranjaEscuro },
    ghost:     { backgroundColor: 'transparent', borderColor: retro.branco },
    danger:    { backgroundColor: retro.vermelho, borderColor: '#9B2C2C' },
    disabled:  { opacity: 0.5 },
    text: {
      fontFamily: retroFonts.pixel,
      fontSize:   r.f.base,
      lineHeight: r.lh.base,
      letterSpacing: 0.5,
      textAlign: 'center',
    },
    primaryText: { color: retro.branco },
    outlineText: { color: retro.laranjaEscuro },
    ghostText:   { color: retro.branco },
    dangerText:  { color: '#fff' },
  });
}
