/**
 * responsive.ts  —  Falando a Bessa
 *
 * ESTRATÉGIA:
 *   • Módulo exporta APENAS funções puras e constantes estáticas (sem Dimensions no topo).
 *   • Valores dinâmicos (cardWidth, fontSize real) vêm do hook useResponsive().
 *   • Assim o web resize funciona: cada render do componente recalcula com o tamanho atual.
 */

import { useWindowDimensions, Platform, PixelRatio } from 'react-native';

// ─── Breakpoints (só números, sem Dimensions) ────────────────────────────────
export const BP = {
  xs: 360,    // Telefone compacto
  sm: 480,    // Telefone padrão
  md: 768,    // Tablet / iPad mini
  lg: 1024,   // Desktop pequeno
  xl: 1280,   // Desktop padrão
} as const;

// ─── Funções puras de escala (não dependem de Dimensions) ────────────────────

/** Clamp utilitário */
function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), max);
}

/**
 * scaleFont(base, screenW)
 * Escala a fonte proporcionalmente à largura da tela.
 * Base de referência: 390px (iPhone 14) para mobile, 1280px para desktop.
 * Clamped para evitar extremos.
 */
export function scaleFont(base: number, screenW: number): number {
  const isDesktop = screenW >= BP.lg;
  const ref = isDesktop ? 1280 : 390;
  const factor = screenW / ref;
  const scaled = base * clamp(factor, 0.75, isDesktop ? 1.4 : 1.15);
  return Math.round(PixelRatio.roundToNearestPixel(scaled));
}

/**
 * scaleSize(base, screenW)
 * Escala padding/margin/dimensões.
 */
export function scaleSize(base: number, screenW: number): number {
  const isDesktop = screenW >= BP.lg;
  const ref = isDesktop ? 1280 : 390;
  const factor = screenW / ref;
  return Math.round(base * clamp(factor, 0.8, isDesktop ? 1.5 : 1.1));
}

// ─── Hook principal — use dentro de componentes ──────────────────────────────

export function useResponsive() {
  const { width: W, height: H } = useWindowDimensions();

  const isWeb      = Platform.OS === 'web';
  const isTiny     = W < BP.xs;
  const isMobile   = W < BP.md;
  const isTablet   = W >= BP.md && W < BP.lg;
  const isDesktop  = W >= BP.lg;

  // ── Fontes (PressStart2P) ──────────────────────────────────────────────────
  // PressStart2P é uma fonte pixel densa — abaixo de 9px fica ilegível.
  // Por isso os tamanhos base foram aumentados para garantir leitura mínima:
  //   micro/tiny/small são usados em subtítulos, descrições e comentários.
  const f = {
    micro:  scaleFont(9,  W),   // rodapé, timestamp          (era 5 — ilegível)
    tiny:   scaleFont(10, W),   // labels, subtítulos          (era 6 — ilegível)
    small:  scaleFont(11, W),   // descrições, comentários     (era 7 — ilegível)
    base:   scaleFont(12, W),   // texto chat / input          (era 8)
    md:     scaleFont(14, W),   // título card                 (era 10)
    lg:     scaleFont(16, W),   // título seção                (era 12)
    xl:     scaleFont(18, W),   // cabeçalho                   (era 14)
    hero:   scaleFont(20, W),   // hero / display              (era 16)
  };

  // ── Line-heights (PressStart2P precisa de ≥1.75× para não cortar glifos) ──
  const lh = {
    micro:  Math.round(f.micro * 1.8),
    tiny:   Math.round(f.tiny  * 1.85),
    small:  Math.round(f.small * 1.8),
    base:   Math.round(f.base  * 1.75),
    md:     Math.round(f.md    * 1.65),
    lg:     Math.round(f.lg    * 1.6),
    xl:     Math.round(f.xl    * 1.5),
    hero:   Math.round(f.hero  * 1.45),
  };

  // ── Espaçamentos ──────────────────────────────────────────────────────────
  const s = {
    xs:   scaleSize(4,  W),
    sm:   scaleSize(8,  W),
    md:   scaleSize(12, W),
    lg:   scaleSize(16, W),
    xl:   scaleSize(20, W),
    x2:   scaleSize(24, W),
    x3:   scaleSize(32, W),
    x4:   scaleSize(40, W),
  };

  // ── Layout ────────────────────────────────────────────────────────────────
  // Web desktop: centraliza conteúdo em coluna limitada
  const contentW  = isDesktop ? Math.min(W * 0.45, 600) : W * 0.92;
  const tileW     = (contentW - s.sm) / 2;
  const logoSize  = scaleSize(isDesktop ? 200 : isTiny ? 140 : 180, W);
  const avatarSz  = scaleSize(isTiny ? 28 : 32, W);
  const sendBtnSz = scaleSize(isTiny ? 44 : 50, W);
  const bdrW      = isTiny ? 3 : 4;
  const padBtn    = scaleSize(isTiny ? 10 : 14, W);
  const padCard   = scaleSize(isDesktop ? 24 : 16, W);
  const bubbleMax = isDesktop ? ('55%' as const) : ('78%' as const);

  // ── TopBar ────────────────────────────────────────────────────────────────
  const topBarH   = scaleSize(isDesktop ? 60 : 48, W);

  return {
    W, H,
    isWeb, isTiny, isMobile, isTablet, isDesktop,
    f,   // fontes
    lh,  // line-heights
    s,   // spacings
    // layout
    contentW, tileW, logoSize, avatarSz, sendBtnSz,
    bdrW, padBtn, padCard, bubbleMax, topBarH,
  };
}

// Tipo exportado para props que recebem o retorno do hook
export type Responsive = ReturnType<typeof useResponsive>;
