'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ColorWheel } from './ColorWheel';

interface ColorWheelSelectorProps {
  colors: string[];
  setColors: (colors: string[]) => void;
  maxColors?: number;
}

export function ColorWheelSelector({ colors, setColors, maxColors = 8 }: ColorWheelSelectorProps) {
  const [mode, setMode] = useState<'free' | 'recommended'>('free');
  const [selectedColor, setSelectedColor] = useState(colors[0] || '#000000');
  const [recommendedColors, setRecommendedColors] = useState<string[]>([]);

  // 生成推荐色彩
  const generateRecommendedColors = (baseColor: string) => {
    // 转换为HSL
    const hsl = hexToHsl(baseColor);
    if (!hsl) return [];

    const { h, s, l } = hsl;
    const recommendations: string[] = [];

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
  };

  // 当选择的颜色变化时，生成推荐色彩
  useEffect(() => {
    if (mode === 'recommended') {
      const recommendations = generateRecommendedColors(selectedColor);
      setRecommendedColors(recommendations);
    }
  }, [selectedColor, mode]);

  // 处理颜色选择
  const handleColorChange = (color: any) => {
    const newColor = color.hex;
    setSelectedColor(newColor);

    if (mode === 'recommended') {
      // 推荐模式下，自动更新为两种颜色的渐变
      const complementary = generateRecommendedColors(newColor)[0];
      setColors([newColor, complementary]);
    }
  };

  // 添加颜色
  const addColor = (color: string) => {
    if (colors.length < maxColors) {
      setColors([...colors, color]);
    }
  };

  // 移除颜色
  const removeColor = (index: number) => {
    if (colors.length > 1) {
      setColors(colors.filter((_, i) => i !== index));
    }
  };

  // 辅助函数：Hex转HSL
  function hexToHsl(hex: string) {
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
  function hslToHex(h: number, s: number, l: number) {
    s /= 100;
    l /= 100;

    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const color = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };

    return `#${f(0)}${f(8)}${f(4)}`;
  }

  return (
    <div className="space-y-4">
      {/* 模式选择 */}
      <div className="flex items-center justify-between pb-2 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
          <h2 className="font-display font-semibold text-lg">Color Wheel</h2>
        </div>
        <div className="flex gap-2">
          <Button
            variant={mode === 'free' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMode('free')}
          >
            Free
          </Button>
          <Button
            variant={mode === 'recommended' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMode('recommended')}
          >
            Recommended
          </Button>
        </div>
      </div>

      {/* 色轮选择器 */}
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="sm:w-1/2 flex justify-center items-center">
          <ColorWheel
            color={selectedColor}
            onChange={handleColorChange}
            size={200}
          />
        </div>

        {/* 颜色列表和推荐 */}
        <div className="sm:w-1/2 space-y-4">
          {/* 当前颜色列表 */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Current Colors ({colors.length}/{maxColors})</h3>
            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2">
              {colors.map((color, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full border border-border"
                    style={{ backgroundColor: color }}
                  />
                  <span className="font-mono text-sm">{color.toUpperCase()}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeColor(index)}
                    disabled={colors.length <= 1}
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    ×
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* 推荐颜色 */}
          {mode === 'recommended' && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">Recommended Colors</h3>
              <div className="grid grid-cols-4 gap-2">
                {recommendedColors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => addColor(color)}
                    className={cn(
                      "w-10 h-10 rounded-full border-2 transition-all",
                      colors.includes(color)
                        ? "border-primary"
                        : "border-transparent hover:border-muted-foreground/30"
                    )}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}

          {/* 自由模式下的添加按钮 */}
          {mode === 'free' && colors.length < maxColors && (
            <Button
              onClick={() => addColor(selectedColor)}
              className="w-full mt-2"
            >
              Add Selected Color
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
