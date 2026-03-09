/**
 * 色彩推荐算法
 * 基于色彩理论中的和谐色彩关系实现
 * 包括：互补色、类似色、三角色、分裂互补色、四角色等
 */

export type ColorHarmonyType = 'complementary' | 'analogous' | 'triadic' | 'splitComplementary' | 'tetradic' | 'monochromatic';

export interface ColorHarmony {
  type: ColorHarmonyType;
  name: string;
  description: string;
  colors: string[];
}

/**
 * 将十六进制颜色转换为HSL
 */
export function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

/**
 * 将HSL转换为十六进制颜色
 */
export function hslToHex(h: number, s: number, l: number): string {
  h = h / 360;
  s = s / 100;
  l = l / 100;

  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  const toHex = (c: number) => {
    const hex = Math.round(c * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

/**
 * 计算互补色（色轮上相对的颜色）
 */
function getComplementaryColors(baseColor: string): string[] {
  const hsl = hexToHsl(baseColor);
  const complementaryHue = (hsl.h + 180) % 360;
  return [
    baseColor,
    hslToHex(complementaryHue, hsl.s, hsl.l)
  ];
}

/**
 * 计算类似色（色轮上相邻的颜色）
 */
function getAnalogousColors(baseColor: string): string[] {
  const hsl = hexToHsl(baseColor);
  return [
    hslToHex((hsl.h - 30 + 360) % 360, hsl.s, hsl.l),
    baseColor,
    hslToHex((hsl.h + 30) % 360, hsl.s, hsl.l)
  ];
}

/**
 * 计算三角色（色轮上等边三角形的三个颜色）
 */
function getTriadicColors(baseColor: string): string[] {
  const hsl = hexToHsl(baseColor);
  return [
    baseColor,
    hslToHex((hsl.h + 120) % 360, hsl.s, hsl.l),
    hslToHex((hsl.h + 240) % 360, hsl.s, hsl.l)
  ];
}

/**
 * 计算分裂互补色（互补色两侧的颜色）
 */
function getSplitComplementaryColors(baseColor: string): string[] {
  const hsl = hexToHsl(baseColor);
  const complementaryHue = (hsl.h + 180) % 360;
  return [
    baseColor,
    hslToHex((complementaryHue - 30 + 360) % 360, hsl.s, hsl.l),
    hslToHex((complementaryHue + 30) % 360, hsl.s, hsl.l)
  ];
}

/**
 * 计算四角色（色轮上矩形的四个颜色）
 */
function getTetradicColors(baseColor: string): string[] {
  const hsl = hexToHsl(baseColor);
  return [
    baseColor,
    hslToHex((hsl.h + 90) % 360, hsl.s, hsl.l),
    hslToHex((hsl.h + 180) % 360, hsl.s, hsl.l),
    hslToHex((hsl.h + 270) % 360, hsl.s, hsl.l)
  ];
}

/**
 * 计算单色（相同色相，不同明度/饱和度）
 */
function getMonochromaticColors(baseColor: string): string[] {
  const hsl = hexToHsl(baseColor);
  return [
    hslToHex(hsl.h, hsl.s, Math.max(20, hsl.l - 30)),
    hslToHex(hsl.h, Math.max(20, hsl.s - 20), hsl.l),
    baseColor,
    hslToHex(hsl.h, Math.min(100, hsl.s + 20), Math.min(90, hsl.l + 20))
  ];
}

/**
 * 根据基础颜色生成所有和谐色彩方案
 */
export function generateColorHarmonies(baseColor: string): ColorHarmony[] {
  return [
    {
      type: 'complementary',
      name: '互补色',
      description: '色轮上相对的颜色，形成强烈对比',
      colors: getComplementaryColors(baseColor)
    },
    {
      type: 'analogous',
      name: '类似色',
      description: '色轮上相邻的颜色，和谐统一',
      colors: getAnalogousColors(baseColor)
    },
    {
      type: 'triadic',
      name: '三角色',
      description: '色轮上等边三角形的三个颜色，平衡且丰富',
      colors: getTriadicColors(baseColor)
    },
    {
      type: 'splitComplementary',
      name: '分裂互补色',
      description: '互补色两侧的颜色，对比强烈但更加柔和',
      colors: getSplitComplementaryColors(baseColor)
    },
    {
      type: 'tetradic',
      name: '四角色',
      description: '色轮上矩形的四个颜色，丰富多彩',
      colors: getTetradicColors(baseColor)
    },
    {
      type: 'monochromatic',
      name: '单色',
      description: '相同色相的不同明度和饱和度，简约优雅',
      colors: getMonochromaticColors(baseColor)
    }
  ];
}

/**
 * 计算两个颜色之间的对比度
 */
export function getContrastRatio(color1: string, color2: string): number {
  const getLuminance = (hex: string) => {
    const rgb = parseInt(hex.slice(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb >> 0) & 0xff;

    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };

  const l1 = getLuminance(color1);
  const l2 = getLuminance(color2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * 获取最佳推荐色彩方案
 * 基于对比度和视觉吸引力评分
 */
export function getBestColorHarmony(baseColor: string): ColorHarmony {
  const harmonies = generateColorHarmonies(baseColor);
  
  // 评分函数：考虑颜色之间的对比度和多样性
  const scoreHarmony = (harmony: ColorHarmony): number => {
    let score = 0;
    const colors = harmony.colors;
    
    // 计算颜色之间的平均对比度
    for (let i = 0; i < colors.length; i++) {
      for (let j = i + 1; j < colors.length; j++) {
        score += getContrastRatio(colors[i], colors[j]);
      }
    }
    
    // 根据色彩方案类型给予额外加分
    switch (harmony.type) {
      case 'complementary':
        score *= 1.2;
        break;
      case 'triadic':
        score *= 1.15;
        break;
      case 'splitComplementary':
        score *= 1.1;
        break;
    }
    
    return score;
  };

  return harmonies.reduce((best, current) => 
    scoreHarmony(current) > scoreHarmony(best) ? current : best
  );
}

/**
 * 从色轮位置计算颜色
 * x, y 为 -1 到 1 之间的值，中心为 (0, 0)
 */
export function getColorFromWheelPosition(x: number, y: number, saturation: number = 100, lightness: number = 50): string {
  // 计算角度（色相）
  let hue = Math.atan2(y, x) * (180 / Math.PI);
  if (hue < 0) hue += 360;
  
  return hslToHex(hue, saturation, lightness);
}

/**
 * 获取色轮上某位置的颜色信息
 */
export function getWheelColorInfo(x: number, y: number): {
  color: string;
  hue: number;
  saturation: number;
  distance: number;
} {
  const distance = Math.sqrt(x * x + y * y);
  const clampedDistance = Math.min(distance, 1);
  
  let hue = Math.atan2(y, x) * (180 / Math.PI);
  if (hue < 0) hue += 360;
  
  const saturation = clampedDistance * 100;
  
  return {
    color: hslToHex(hue, saturation, 50),
    hue,
    saturation,
    distance: clampedDistance
  };
}
