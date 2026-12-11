import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useTheme } from 'styled-components';
import { SignatureProps } from '@a-little-world/little-world-design-system-core';
import {
  SignatureWrapper,
  SignatureLabel,
  SignatureCanvas,
  ClearButton,
} from './styles';

export { SignatureProps };

const EXPORT_STROKE_COLOR = '#111827';
const EXPORT_BACKGROUND_COLOR = '#FFFFFF';

// recolors the ink, keeping its alpha
const tint = (ctx: CanvasRenderingContext2D, color: string) => {
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.globalCompositeOperation = 'source-over';
};

const toExportDataUrl = (
  canvas: HTMLCanvasElement,
  strokeColor: string,
  backgroundColor: string,
) => {
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width = canvas.width;
  exportCanvas.height = canvas.height;
  const ctx = exportCanvas.getContext('2d');
  if (!ctx) return null;
  ctx.drawImage(canvas, 0, 0);
  tint(ctx, strokeColor);
  ctx.globalCompositeOperation = 'destination-over';
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
  return exportCanvas.toDataURL('image/png');
};

const Signature: React.FC<SignatureProps> = ({
  width = 400,
  height = 200,
  strokeColor,
  strokeWidth = 2,
  backgroundColor,
  disabled = false,
  onChange,
  onClear,
  label = 'Sign here',
  clearLabel = 'Clear',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isEmpty, setIsEmpty] = useState(true);
  const labelId = useId();
  const mountedRef = useRef(false);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const theme = useTheme();
  const inkColor = disabled
    ? theme.color.text.disabled
    : (strokeColor ?? theme.color.text.primary);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctxRef.current = ctx;
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (mountedRef.current) {
      setIsEmpty(true);
      onChangeRef.current?.(null);
    }
    mountedRef.current = true;
  }, [width, height]);

  useEffect(() => {
    if (ctxRef.current) tint(ctxRef.current, inkColor);
  }, [inkColor]);

  const getPos = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      const scaleX = width / rect.width;
      const scaleY = height / rect.height;
      if ('touches' in e && e.touches.length > 0) {
        return {
          x: (e.touches[0].clientX - rect.left) * scaleX,
          y: (e.touches[0].clientY - rect.top) * scaleY,
        };
      }
      if ('clientX' in e) {
        return {
          x: (e.clientX - rect.left) * scaleX,
          y: (e.clientY - rect.top) * scaleY,
        };
      }
      return { x: 0, y: 0 };
    },
    [width, height],
  );

  const startDraw = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (disabled) return;
      e.preventDefault();
      const ctx = ctxRef.current;
      if (!ctx) return;
      const { x, y } = getPos(e);
      ctx.beginPath();
      ctx.moveTo(x, y);
      setIsDrawing(true);
    },
    [disabled, getPos],
  );

  const draw = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (!isDrawing || disabled) return;
      e.preventDefault();
      const ctx = ctxRef.current;
      if (!ctx) return;
      ctx.strokeStyle = inkColor;
      ctx.lineWidth = strokeWidth;
      const { x, y } = getPos(e);
      ctx.lineTo(x, y);
      ctx.stroke();
    },
    [isDrawing, disabled, inkColor, strokeWidth, getPos],
  );

  const stopDraw = useCallback(() => {
    if (!isDrawing) return;
    setIsDrawing(false);
    setIsEmpty(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    onChange?.(
      toExportDataUrl(
        canvas,
        strokeColor ?? EXPORT_STROKE_COLOR,
        backgroundColor ?? EXPORT_BACKGROUND_COLOR,
      ),
    );
  }, [isDrawing, onChange, strokeColor, backgroundColor]);

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, width, height);
    setIsEmpty(true);
    onChange?.(null);
    onClear?.();
  };

  return (
    <SignatureWrapper>
      <SignatureLabel id={labelId}>{label}</SignatureLabel>
      <SignatureCanvas
        ref={canvasRef}
        width={width}
        height={height}
        aria-labelledby={labelId}
        role="img"
        $backgroundColor={backgroundColor}
        $disabled={disabled}
        onMouseDown={startDraw}
        onMouseMove={draw}
        onMouseUp={stopDraw}
        onMouseLeave={stopDraw}
        onTouchStart={startDraw}
        onTouchMove={draw}
        onTouchEnd={stopDraw}
      />
      <ClearButton type="button" onClick={clear} disabled={disabled || isEmpty}>
        {clearLabel}
      </ClearButton>
    </SignatureWrapper>
  );
};

export default Signature;
