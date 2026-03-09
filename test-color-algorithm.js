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

// 测试函数
function testColorAlgorithm() {
  console.log('Testing color recommendation algorithm...');
  
  // 测试用例1：红色
  console.log('\nTest 1: Red (#FF0000)');
  const redRecommendations = generateRecommendedColors('#FF0000');
  console.log('Recommended colors:', redRecommendations);
  
  // 测试用例2：蓝色
  console.log('\nTest 2: Blue (#0000FF)');
  const blueRecommendations = generateRecommendedColors('#0000FF');
  console.log('Recommended colors:', blueRecommendations);
  
  // 测试用例3：绿色
  console.log('\nTest 3: Green (#00FF00)');
  const greenRecommendations = generateRecommendedColors('#00FF00');
  console.log('Recommended colors:', greenRecommendations);
  
  // 测试用例4：紫色
  console.log('\nTest 4: Purple (#800080)');
  const purpleRecommendations = generateRecommendedColors('#800080');
  console.log('Recommended colors:', purpleRecommendations);
  
  console.log('\nAll tests completed!');
}

// 运行测试
testColorAlgorithm();
