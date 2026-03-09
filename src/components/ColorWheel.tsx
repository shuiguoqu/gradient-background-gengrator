'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { generateColorHarmonies, getWheelColorInfo, ColorHarmony, hexToHsl } from '@/lib/colorRecommendation';
import { Palette, Sparkles, Check, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type SelectionMode = 'free' | 'recommendation';

interface ColorWheelProps {
  selectedColors: string[];
  onColorsChange: (colors: string[]) => void;
  maxColors?: number;
  className?: string;
}

export function ColorWheel({
  selectedColors,
  onColorsChange,
  maxColors = 8,
  className
}: ColorWheelProps) {
  const [mode, setMode] = useState<SelectionMode>('free');
  const [harmonies, setHarmonies] = useState<ColorHarmony[]>([]);
  const [selectedHarmony, setSelectedHarmony] = useState<ColorHarmony | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const wheelRef = useRef<HTMLDivElement>(null);

  const wheelSize = 280;
  const center = wheelSize / 2;
  const radius = wheelSize / 2 - 20;

  // 生成色轮的渐变背景
  const wheelGradient = `conic-gradient(
    from 0deg,
    hsl(0, 100%, 50%),
    hsl(30, 100%, 50%),
    hsl(60, 100%, 50%),
    hsl(90, 100%, 50%),
    hsl(120, 100%, 50%),
    hsl(150, 100%, 50%),
    hsl(180, 100%, 50%),
    hsl(210, 100%, 50%),
    hsl(240, 100%, 50%),
    hsl(270, 100%, 50%),
    hsl(300, 100%, 50%),
    hsl(330, 100%, 50%),
    hsl(360, 100%, 50%)
  )`;

  // 获取鼠标/触摸在色轮上的位置
  const getPositionFromEvent = useCallback((e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
    if (!wheelRef.current) return null;
    
    const rect = wheelRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    
    const x = (clientX - rect.left - center) / radius;
    const y = (clientY - rect.top - center) / radius;
    
    return { x, y };
  }, [center, radius]);

  // 处理色轮点击/拖动
  const handleWheelInteraction = useCallback((e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
    const pos = getPositionFromEvent(e);
    if (!pos) return;

    const distance = Math.sqrt(pos.x * pos.x + pos.y * pos.y);
    if (distance > 1) return; // 在色轮外部

    const colorInfo = getWheelColorInfo(pos.x, pos.y);
    
    if (mode === 'free') {
      // 自由选择模式：添加或更新颜色
      if (selectedColors.length < maxColors) {
        onColorsChange([...selectedColors, colorInfo.color]);
      } else {
        // 如果达到最大颜色数，替换最后一个
        const newColors = [...selectedColors];
        newColors[newColors.length - 1] = colorInfo.color;
        onColorsChange(newColors);
      }
    } else {
      // 推荐模式：基于选择的颜色生成和谐色彩方案
      const newHarmonies = generateColorHarmonies(colorInfo.color);
      setHarmonies(newHarmonies);
      setSelectedHarmony(newHarmonies[0]);
      onColorsChange(newHarmonies[0].colors);
    }
  }, [mode, selectedColors, maxColors, onColorsChange, getPositionFromEvent]);

  // 鼠标事件处理
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    handleWheelInteraction(e);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    handleWheelInteraction(e);
  }, [isDragging, handleWheelInteraction]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // 全局鼠标事件监听
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // 应用推荐的色彩方案
  const applyHarmony = (harmony: ColorHarmony) => {
    setSelectedHarmony(harmony);
    onColorsChange(harmony.colors);
  };

  // 移除颜色
  const removeColor = (index: number) => {
    const newColors = selectedColors.filter((_, i) => i !== index);
    onColorsChange(newColors);
  };

  // 清空颜色
  const clearColors = () => {
    onColorsChange([]);
    setHarmonies([]);
    setSelectedHarmony(null);
  };

  // 计算颜色在色轮上的位置
  const getColorPosition = (color: string) => {
    const hsl = hexToHsl(color);
    const angle = (hsl.h - 90) * (Math.PI / 180); // -90度偏移使0度在顶部
    const distance = (hsl.s / 100) * radius * 0.85;
    return {
      x: center + Math.cos(angle) * distance,
      y: center + Math.sin(angle) * distance
    };
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* 模式切换 */}
      <div className="flex gap-2 p-1 bg-muted rounded-xl">
        <button
          onClick={() => setMode('free')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
            mode === 'free'
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Palette className="w-4 h-4" />
          自由选择
        </button>
        <button
          onClick={() => setMode('recommendation')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
            mode === 'recommendation'
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Sparkles className="w-4 h-4" />
          推荐选择
        </button>
      </div>

      {/* 色轮 */}
      <div className="flex flex-col items-center gap-6">
        <div
          ref={wheelRef}
          className="relative rounded-full cursor-crosshair select-none"
          style={{
            width: wheelSize,
            height: wheelSize,
            background: wheelGradient,
            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.1), 0 4px 20px rgba(0,0,0,0.1)'
          }}
          onMouseDown={handleMouseDown}
        >
          {/* 内部白色渐变（饱和度控制） */}
          <div
            className="absolute inset-4 rounded-full"
            style={{
              background: 'radial-gradient(circle, white 0%, transparent 70%)'
            }}
          />
          
          {/* 中心区域 */}
          <div
            className="absolute rounded-full bg-white dark:bg-gray-900 shadow-inner"
            style={{
              width: 40,
              height: 40,
              left: center - 20,
              top: center - 20
            }}
          />

          {/* 已选颜色标记 */}
          {selectedColors.map((color, index) => {
            const pos = getColorPosition(color);
            return (
              <div
                key={`${color}-${index}`}
                className="absolute w-6 h-6 rounded-full border-2 border-white dark:border-gray-900 shadow-md transition-transform hover:scale-110"
                style={{
                  backgroundColor: color,
                  left: pos.x - 12,
                  top: pos.y - 12,
                  zIndex: 10 + index
                }}
                title={`颜色 ${index + 1}: ${color}`}
              />
            );
          })}


        </div>

        {/* 操作按钮 */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={clearColors}
            disabled={selectedColors.length === 0}
            className="text-muted-foreground"
          >
            <RefreshCw className="w-4 h-4 mr-1" />
            清空
          </Button>
        </div>
      </div>

      {/* 已选颜色展示 */}
      {selectedColors.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">
              已选颜色 ({selectedColors.length}/{maxColors})
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedColors.map((color, index) => (
              <div
                key={`selected-${color}-${index}`}
                className="group relative flex items-center gap-2 px-3 py-2 bg-muted rounded-lg"
              >
                <div
                  className="w-6 h-6 rounded-full border border-border"
                  style={{ backgroundColor: color }}
                />
                <span className="text-xs font-mono uppercase">{color}</span>
                <button
                  onClick={() => removeColor(index)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 推荐色彩方案（仅在推荐模式下显示） */}
      {mode === 'recommendation' && harmonies.length > 0 && (
        <div className="space-y-3">
          <span className="text-sm font-medium text-muted-foreground">
            推荐色彩方案
          </span>
          <div className="grid grid-cols-1 gap-2 max-h-[200px] overflow-y-auto pr-1">
            {harmonies.map((harmony) => (
              <button
                key={harmony.type}
                onClick={() => applyHarmony(harmony)}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg border transition-all text-left",
                  selectedHarmony?.type === harmony.type
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50 hover:bg-muted/50"
                )}
              >
                <div className="flex -space-x-1">
                  {harmony.colors.map((color, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-background"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{harmony.name}</span>
                    {selectedHarmony?.type === harmony.type && (
                      <Check className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground truncate">
                    {harmony.description}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 提示文字 */}
      <p className="text-xs text-muted-foreground text-center">
        {mode === 'free'
          ? '在色轮上点击或拖动来选择颜色'
          : '在色轮上选择一个基础颜色，系统将推荐和谐的色彩方案'}
      </p>
    </div>
  );
}
