/** Tipos do módulo iungo-hero.js (animação 3D da Hero feita com o Codex/Blender). */
export type IungoHeroDispose = (() => void) & {
  ready: Promise<{ ok: boolean; error?: unknown }>;
  pause: (p: boolean) => void;
  seek: (s: number) => void;
  getState: () => Record<string, unknown>;
};
export function mountIungoHero(
  container: HTMLElement,
  options?: { assetBaseUrl?: string; decoderPath?: string; duration?: number; autoplay?: boolean; hoverRotation?: number; fallbackUrl?: string },
): IungoHeroDispose;
