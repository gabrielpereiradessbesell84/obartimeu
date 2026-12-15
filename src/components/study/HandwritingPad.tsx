import { useEffect, useRef, useState } from "react";

interface HandwritingPadProps {
  initialDrawing?: string;
  onChangeDrawing?: (dataUrl: string) => void;
  onClear?: () => void;
  height?: number;
}

export function HandwritingPad({
  initialDrawing,
  onChangeDrawing,
  onClear,
  height = 280,
}: HandwritingPadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const currentDataUrlRef = useRef<string>(initialDrawing ?? "");
  const [hasStroke, setHasStroke] = useState(Boolean(initialDrawing));

  useEffect(() => {
    currentDataUrlRef.current = initialDrawing ?? "";
    setHasStroke(Boolean(initialDrawing));
  }, [initialDrawing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    const width = parent ? Math.max(240, parent.clientWidth) : 600;
    const ratio = window.devicePixelRatio || 1;

    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#3c3329";
    ctx.lineWidth = 2.5;

    const source = currentDataUrlRef.current;
    if (source) {
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
      };
      img.src = source;
    }
  }, [height, initialDrawing]);

  function getPoint(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPointRef.current = getPoint(e);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const current = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(current.x, current.y);
    ctx.stroke();

    lastPointRef.current = current;
    setHasStroke(true);
  }

  function finishStroke(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const canvas = canvasRef.current;
    if (canvas) {
      const nextUrl = canvas.toDataURL("image/png");
      currentDataUrlRef.current = nextUrl;
      onChangeDrawing?.(nextUrl);
    }
  }

  function handleClear() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const ratio = window.devicePixelRatio || 1;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    currentDataUrlRef.current = "";
    setHasStroke(false);
    onChangeDrawing?.("");
    onClear?.();
  }

  return (
    <div>
      <div
        style={{
          border: "1px solid var(--border)",
          borderRadius: "8px",
          background: "var(--card)",
          overflow: "hidden",
        }}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          style={{ display: "block", width: "100%", touchAction: "none" }}
        />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "8px",
          gap: "12px",
        }}
      >
        <span style={{ fontSize: "11px", color: "var(--muted-foreground)" }}>
          {hasStroke ? "Traço pronto na folha" : "Escreva com a caneta ou dedo"}
        </span>
        <button
          type="button"
          className="text-button"
          onClick={handleClear}
          disabled={!hasStroke}
        >
          Limpar folha
        </button>
      </div>
    </div>
  );
}