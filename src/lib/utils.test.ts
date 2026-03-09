// 测试色彩推荐算法

// 辅助函数：Hex转HSL
function hexToHsl(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return null;

  let r = parseInt(result[1], 16) / 255;
  let g = parseInt(result[2], 16) / 255;
  let b = parseInt(result[3], 16) / 255;

  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

// 辅助函数：HSL转Hex
function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;

  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const color = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };

  return `#${f(0)}${f(8)}${f(4)}`;
}

// 生成推荐色彩
function generateRecommendedColors(baseColor) {
  // 转换为HSL
  const hsl = hexToHsl(baseColor);
  if (!hsl) return [];

  const { h, s, l } = hsl;
  const recommendations = [];

  // 互补色
  const complementary = hslToHex((h + 180) % 360, s, l);
  recommendations.push(complementary);

  // 类比色
  const analogous1 = hslToHex((h + 30) % 360, s, l);
  const analogous2 = hslToHex((h - 30 + 360) % 360, s, l);
  recommendations.push(analogous1, analogous2);

  // 三元色
  const triadic1 = hslToHex((h + 120) % 360, s, l);
  const triadic2 = hslToHex((h + 240) % 360, s, l);
  recommendations.push(triadic1, triadic2);

  // 调整亮度的变体
  const lighter = hslToHex(h, s, Math.min(100, l + 15));
  const darker = hslToHex(h, s, Math.max(0, l - 15));
  recommendations.push(lighter, darker);

  return recommendations;
}

describe('Color Algorithm Tests', () => {
  test('hexToHsl should convert hex to HSL correctly', () => {
    const hsl = hexToHsl('#FF0000');
    expect(hsl).toEqual({ h: 0, s: 100, l: 50 });

    const hslBlue = hexToHsl('#0000FF');
    expect(hslBlue).toEqual({ h: 240, s: 100, l: 50 });

    const hslGreen = hexToHsl('#00FF00');
    expect(hslGreen).toEqual({ h: 120, s: 100, l: 50 });
  });

  test('hslToHex should convert HSL to hex correctly', () => {
    const hex = hslToHex(0, 100, 50);
    expect(hex).toBe('#ff0000');

    const hexBlue = hslToHex(240, 100, 50);
    expect(hexBlue).toBe('#0000ff');

    const hexGreen = hslToHex(120, 100, 50);
    expect(hexGreen).toBe('#00ff00');
  });

  test('generateRecommendedColors should return 7 recommended colors', () => {
    const recommendations = generateRecommendedColors('#FF0000');
    expect(recommendations).toHaveLength(7);
  });

  test('generateRecommendedColors should return correct complementary color', () => {
    const recommendations = generateRecommendedColors('#FF0000');
    const complementary = recommendations[0];
    expect(complementary).toBe('#00ffff'); // Cyan is complementary to red
  });

  test('generateRecommendedColors should return correct analogous colors', () => {
    const recommendations = generateRecommendedColors('#FF0000');
    const analogous1 = recommendations[1];
    const analogous2 = recommendations[2];
    expect(analogous1).toBe('#ff8000'); // Orange
    expect(analogous2).toBe('#ff0080'); // Pink
  });

  test('generateRecommendedColors should return correct triadic colors', () => {
    const recommendations = generateRecommendedColors('#FF0000');
    const triadic1 = recommendations[3];
    const triadic2 = recommendations[4];
    expect(triadic1).toBe('#00ff00'); // Green
    expect(triadic2).toBe('#0000ff'); // Blue
  });

  test('generateRecommendedColors should return correct light and dark variants', () => {
    const recommendations = generateRecommendedColors('#FF0000');
    const lighter = recommendations[5];
    const darker = recommendations[6];
    expect(lighter).toBe('#ff4d4d'); // Lighter red
    expect(darker).toBe('#b30000'); // Darker red
  });

  test('generateRecommendedColors should handle invalid hex colors', () => {
    const recommendations = generateRecommendedColors('invalid');
    expect(recommendations).toEqual([]);
  });
});
