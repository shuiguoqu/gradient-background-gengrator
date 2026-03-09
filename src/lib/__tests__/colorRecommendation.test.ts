/**
 * 色彩推荐算法测试
 */

import {
  hexToHsl,
  hslToHex,
  generateColorHarmonies,
  getBestColorHarmony,
  getContrastRatio,
  getWheelColorInfo,
  ColorHarmonyType
} from '../colorRecommendation';

describe('Color Recommendation Algorithm', () => {
  describe('hexToHsl', () => {
    it('should convert red hex to HSL correctly', () => {
      const result = hexToHsl('#FF0000');
      expect(result.h).toBeCloseTo(0, 0);
      expect(result.s).toBeCloseTo(100, 0);
      expect(result.l).toBeCloseTo(50, 0);
    });

    it('should convert green hex to HSL correctly', () => {
      const result = hexToHsl('#00FF00');
      expect(result.h).toBeCloseTo(120, 0);
      expect(result.s).toBeCloseTo(100, 0);
      expect(result.l).toBeCloseTo(50, 0);
    });

    it('should convert blue hex to HSL correctly', () => {
      const result = hexToHsl('#0000FF');
      expect(result.h).toBeCloseTo(240, 0);
      expect(result.s).toBeCloseTo(100, 0);
      expect(result.l).toBeCloseTo(50, 0);
    });

    it('should convert white hex to HSL correctly', () => {
      const result = hexToHsl('#FFFFFF');
      expect(result.h).toBe(0);
      expect(result.s).toBe(0);
      expect(result.l).toBeCloseTo(100, 0);
    });

    it('should convert black hex to HSL correctly', () => {
      const result = hexToHsl('#000000');
      expect(result.h).toBe(0);
      expect(result.s).toBe(0);
      expect(result.l).toBeCloseTo(0, 0);
    });
  });

  describe('hslToHex', () => {
    it('should convert HSL to red hex correctly', () => {
      const result = hslToHex(0, 100, 50);
      expect(result).toBe('#FF0000');
    });

    it('should convert HSL to green hex correctly', () => {
      const result = hslToHex(120, 100, 50);
      expect(result).toBe('#00FF00');
    });

    it('should convert HSL to blue hex correctly', () => {
      const result = hslToHex(240, 100, 50);
      expect(result).toBe('#0000FF');
    });

    it('should convert HSL to white hex correctly', () => {
      const result = hslToHex(0, 0, 100);
      expect(result).toBe('#FFFFFF');
    });

    it('should convert HSL to black hex correctly', () => {
      const result = hslToHex(0, 0, 0);
      expect(result).toBe('#000000');
    });
  });

  describe('generateColorHarmonies', () => {
    it('should generate 6 different harmony types', () => {
      const harmonies = generateColorHarmonies('#FF0000');
      expect(harmonies).toHaveLength(6);
      
      const types: ColorHarmonyType[] = ['complementary', 'analogous', 'triadic', 'splitComplementary', 'tetradic', 'monochromatic'];
      types.forEach(type => {
        expect(harmonies.some(h => h.type === type)).toBe(true);
      });
    });

    it('should include base color in each harmony', () => {
      const baseColor = '#5135FF';
      const harmonies = generateColorHarmonies(baseColor);
      
      harmonies.forEach(harmony => {
        expect(harmony.colors.map(c => c.toUpperCase())).toContain(baseColor.toUpperCase());
      });
    });

    it('should generate correct complementary colors', () => {
      const harmonies = generateColorHarmonies('#FF0000');
      const complementary = harmonies.find(h => h.type === 'complementary');
      
      expect(complementary).toBeDefined();
      expect(complementary!.colors).toHaveLength(2);
      // 红色的互补色应该是青色
      expect(complementary!.colors[1]).toBe('#00FFFF');
    });

    it('should generate correct analogous colors', () => {
      const harmonies = generateColorHarmonies('#FF0000');
      const analogous = harmonies.find(h => h.type === 'analogous');
      
      expect(analogous).toBeDefined();
      expect(analogous!.colors).toHaveLength(3);
    });

    it('should generate correct triadic colors', () => {
      const harmonies = generateColorHarmonies('#FF0000');
      const triadic = harmonies.find(h => h.type === 'triadic');
      
      expect(triadic).toBeDefined();
      expect(triadic!.colors).toHaveLength(3);
      // 三角色应该间隔120度
      expect(triadic!.colors[1]).toBe('#00FF00'); // 120度
      expect(triadic!.colors[2]).toBe('#0000FF'); // 240度
    });

    it('should generate correct tetradic colors', () => {
      const harmonies = generateColorHarmonies('#FF0000');
      const tetradic = harmonies.find(h => h.type === 'tetradic');
      
      expect(tetradic).toBeDefined();
      expect(tetradic!.colors).toHaveLength(4);
    });
  });

  describe('getBestColorHarmony', () => {
    it('should return a valid harmony', () => {
      const best = getBestColorHarmony('#FF0000');
      expect(best).toBeDefined();
      expect(best.type).toBeDefined();
      expect(best.colors).toBeDefined();
      expect(best.colors.length).toBeGreaterThan(0);
    });

    it('should include base color in best harmony', () => {
      const baseColor = '#00FF00';
      const best = getBestColorHarmony(baseColor);
      expect(best.colors.map(c => c.toUpperCase())).toContain(baseColor.toUpperCase());
    });
  });

  describe('getContrastRatio', () => {
    it('should return high contrast for black and white', () => {
      const ratio = getContrastRatio('#000000', '#FFFFFF');
      expect(ratio).toBeCloseTo(21, 0); // 最大对比度
    });

    it('should return low contrast for similar colors', () => {
      const ratio = getContrastRatio('#777777', '#888888');
      expect(ratio).toBeLessThan(2);
    });

    it('should return 1 for same color', () => {
      const ratio = getContrastRatio('#FF0000', '#FF0000');
      expect(ratio).toBeCloseTo(1, 0);
    });

    it('should be symmetric', () => {
      const ratio1 = getContrastRatio('#FF0000', '#00FF00');
      const ratio2 = getContrastRatio('#00FF00', '#FF0000');
      expect(ratio1).toBe(ratio2);
    });
  });

  describe('getWheelColorInfo', () => {
    it('should return correct color for center position', () => {
      const info = getWheelColorInfo(0, 0);
      expect(info.distance).toBe(0);
      expect(info.saturation).toBe(0);
    });

    it('should return correct hue for right position (0 degrees)', () => {
      const info = getWheelColorInfo(1, 0);
      expect(info.hue).toBeCloseTo(0, 0);
      expect(info.saturation).toBeCloseTo(100, 0);
    });

    it('should return correct hue for top position (90 degrees)', () => {
      const info = getWheelColorInfo(0, 1);
      expect(info.hue).toBeCloseTo(90, 0);
    });

    it('should return correct hue for left position (180 degrees)', () => {
      const info = getWheelColorInfo(-1, 0);
      expect(info.hue).toBeCloseTo(180, 0);
    });

    it('should return correct hue for bottom position (270 degrees)', () => {
      const info = getWheelColorInfo(0, -1);
      expect(info.hue).toBeCloseTo(270, 0);
    });

    it('should clamp distance to 1', () => {
      const info = getWheelColorInfo(2, 0);
      expect(info.distance).toBe(1);
      expect(info.saturation).toBe(100);
    });
  });

  describe('Color Harmony Properties', () => {
    it('all harmonies should have valid metadata', () => {
      const harmonies = generateColorHarmonies('#5135FF');
      
      harmonies.forEach(harmony => {
        expect(harmony.name).toBeTruthy();
        expect(harmony.description).toBeTruthy();
        expect(harmony.type).toBeTruthy();
        expect(harmony.colors.length).toBeGreaterThan(1);
        
        // 所有颜色应该是有效的十六进制格式
        harmony.colors.forEach(color => {
          expect(color).toMatch(/^#[0-9A-F]{6}$/i);
        });
      });
    });

    it('monochromatic harmony should have same hue', () => {
      const baseColor = '#FF5733';
      const harmonies = generateColorHarmonies(baseColor);
      const monochromatic = harmonies.find(h => h.type === 'monochromatic');
      
      const baseHsl = hexToHsl(baseColor);
      monochromatic!.colors.forEach(color => {
        const hsl = hexToHsl(color);
        expect(hsl.h).toBeCloseTo(baseHsl.h, 0);
      });
    });
  });
});

// 运行测试的辅助函数
export function runTests() {
  console.log('Running color recommendation tests...\n');
  
  // 测试颜色转换
  const testColor = '#FF5733';
  console.log(`测试颜色: ${testColor}`);
  
  const hsl = hexToHsl(testColor);
  console.log(`HSL转换: H=${hsl.h.toFixed(1)}, S=${hsl.s.toFixed(1)}, L=${hsl.l.toFixed(1)}`);
  
  const backToHex = hslToHex(hsl.h, hsl.s, hsl.l);
  console.log(`转换回Hex: ${backToHex}`);
  console.log(`转换一致性: ${testColor.toUpperCase() === backToHex ? '✓ 通过' : '✗ 失败'}\n`);
  
  // 测试色彩方案生成
  console.log('生成色彩方案:');
  const harmonies = generateColorHarmonies(testColor);
  harmonies.forEach(harmony => {
    console.log(`\n${harmony.name} (${harmony.type}):`);
    console.log(`  描述: ${harmony.description}`);
    console.log(`  颜色: ${harmony.colors.join(', ')}`);
  });
  
  // 测试最佳推荐
  console.log('\n\n最佳推荐:');
  const best = getBestColorHarmony(testColor);
  console.log(`类型: ${best.name}`);
  console.log(`颜色: ${best.colors.join(', ')}`);
  
  // 测试对比度
  console.log('\n\n对比度测试:');
  const contrast1 = getContrastRatio('#000000', '#FFFFFF');
  console.log(`黑白对比度: ${contrast1.toFixed(2)} (期望: 21.00)`);
  
  const contrast2 = getContrastRatio('#FF0000', '#00FF00');
  console.log(`红绿对比度: ${contrast2.toFixed(2)}`);
  
  console.log('\n测试完成!');
}

// 如果直接运行此文件
if (typeof window === 'undefined' && require.main === module) {
  runTests();
}
