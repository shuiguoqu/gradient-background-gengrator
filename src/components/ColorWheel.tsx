'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface ColorWheelProps {
  color: string;
  onChange: (color: { hex: string }) => void;
  className?: string;
  size?: number;
}

export function ColorWheel({ color, onChange, className, size = 200 }: ColorWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 生成色轮
  const generateColorWheel = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY);

    // 清除画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 绘制色轮
    for (let angle = 0; angle < 360; angle++) {
      const startAngle = (angle * Math.PI) / 180;
      const endAngle = ((angle + 1) * Math.PI) / 180;

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();

      // 计算HSL颜色
      const h = angle;
      const s = 100;
      const l = 50;
      ctx.fillStyle = `hsl(${h}, ${s}%, ${l}%)`;
      ctx.fill();
    }

    // 绘制中心白色圆
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.4, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    // 绘制中心黑色边框
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.4, 0, 2 * Math.PI);
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    ctx.stroke();
  };

  // 处理点击事件
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const dx = x - centerX;
    const dy = y - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const radius = Math.min(centerX, centerY);

    // 只处理色轮区域的点击
    if (distance <= radius && distance >= radius * 0.4) {
      // 计算角度
      let angle = Math.atan2(dy, dx) * (180 / Math.PI);
      if (angle < 0) angle += 360;

      // 计算颜色
      const h = angle;
      const s = 100;
      const l = 50;
      const hex = hslToHex(h, s, l);

      onChange({ hex });
    }
  };

  // 辅助函数：HSL转Hex
  const hslToHex = (h: number, s: number, l: number) => {
    s /= 100;
    l /= 100;

    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const color = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };

    return `#${f(0)}${f(8)}${f(4)}`;
  };

  // 初始化和调整大小时重新生成色轮
  useEffect(() => {
    generateColorWheel();
  }, [size]);

  return (
    <div
      ref={containerRef}
      className={cn('relative cursor-pointer', className)}
      onClick={handleClick}
      style={{ width: size, height: size }}
    >
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="w-full h-full rounded-full"
      />
      {/* 选中颜色指示器 */}
      <div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white shadow-md"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}
