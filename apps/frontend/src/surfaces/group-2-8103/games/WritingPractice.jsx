import { useEffect, useMemo, useRef, useState } from "react";

import { playChineseTTS } from "../../../shared/features/games/gameSound.js";
import { hasStrokeData, strokeCountOf } from "./strokeCount.js";

const CANVAS_SIZE = 420;
const GRID_PADDING = 40;

function drawGrid(ctx, size) {
  ctx.clearRect(0, 0, size, size);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(134, 105, 59, 0.5)";
  ctx.strokeRect(GRID_PADDING, GRID_PADDING, size - GRID_PADDING * 2, size - GRID_PADDING * 2);

  const mid = size / 2;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 6]);
  ctx.strokeStyle = "rgba(134, 105, 59, 0.45)";
  ctx.beginPath();
  ctx.moveTo(GRID_PADDING, mid);
  ctx.lineTo(size - GRID_PADDING, mid);
  ctx.moveTo(mid, GRID_PADDING);
  ctx.lineTo(mid, size - GRID_PADDING);
  ctx.moveTo(GRID_PADDING, GRID_PADDING);
  ctx.lineTo(size - GRID_PADDING, size - GRID_PADDING);
  ctx.moveTo(size - GRID_PADDING, GRID_PADDING);
  ctx.lineTo(GRID_PADDING, size - GRID_PADDING);
  ctx.setLineDash([]);
}

function drawGuide(ctx, hanzi, size) {
  const chars = [...hanzi];
  const perChar = (size - GRID_PADDING * 2) / Math.max(1, chars.length);
  const fontSize = perChar * 0.88;
  ctx.save();
  ctx.font = `${fontSize}px "Noto Sans SC", "Noto Serif SC", serif`;
  ctx.fillStyle = "rgba(199, 150, 70, 0.38)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  chars.forEach((char, i) => {
    const x = GRID_PADDING + perChar * i + perChar / 2;
    const y = size / 2 + fontSize * 0.04;
    ctx.fillText(char, x, y);
  });
  ctx.restore();
}

export function WritingPractice({ words, onExit }) {
  const canvasRef = useRef(null);
  const drawLayerRef = useRef(null);
  const drawingRef = useRef(false);
  const [selected, setSelected] = useState(words[0] || null);
  const [coverage, setCoverage] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const hanzi = selected?.hanzi || "";
  const hasData = hasStrokeData(hanzi);

  const sortedByLevel = useMemo(() => {
    const order = ["HSK1", "HSK2", "HSK3"];
    return order
      .map((level) => ({ level, items: words.filter((word) => word.book_id === level) }))
      .filter((group) => group.items.length > 0);
  }, [words]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    drawGrid(ctx, CANVAS_SIZE);
    drawGuide(ctx, hanzi, CANVAS_SIZE);

    drawLayerRef.current = document.createElement("canvas");
    drawLayerRef.current.width = CANVAS_SIZE;
    drawLayerRef.current.height = CANVAS_SIZE;
    setCoverage(null);
    return undefined;
  }, [hanzi, selected]);

  const toLocalPoint = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scale = CANVAS_SIZE / rect.width;
    return {
      x: (event.clientX - rect.left) * scale,
      y: (event.clientY - rect.top) * scale,
    };
  };

  const handlePointerDown = (event) => {
    event.preventDefault();
    const layer = drawLayerRef.current;
    if (!layer) return;
    const ctx = layer.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 14;
    ctx.strokeStyle = "rgba(43, 36, 28, 0.95)";
    const point = toLocalPoint(event);
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
    ctx.lineTo(point.x + 0.01, point.y + 0.01);
    ctx.stroke();
    drawingRef.current = true;
    setIsDrawing(true);
    setCoverage(null);
    canvasRef.current.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!drawingRef.current) return;
    const layer = drawLayerRef.current;
    if (!layer) return;
    const ctx = layer.getContext("2d");
    const point = toLocalPoint(event);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
  };

  const finishStroke = () => {
    drawingRef.current = false;
    setIsDrawing(false);
  };

  const handlePointerUp = (event) => {
    finishStroke();
    try {
      canvasRef.current?.releasePointerCapture?.(event.pointerId);
    } catch {
      // pointer already released
    }
  };

  const redraw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    drawGrid(ctx, CANVAS_SIZE);
    drawGuide(ctx, hanzi, CANVAS_SIZE);
    ctx.drawImage(drawLayerRef.current, 0, 0);
  };

  const clearBoard = () => {
    const layer = drawLayerRef.current;
    if (!layer) return;
    layer.getContext("2d").clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    redraw();
    setCoverage(null);
  };

  const checkBoard = () => {
    const layer = drawLayerRef.current;
    const canvas = canvasRef.current;
    if (!layer || !canvas) return;
    const guideCanvas = document.createElement("canvas");
    guideCanvas.width = CANVAS_SIZE;
    guideCanvas.height = CANVAS_SIZE;
    const guideCtx = guideCanvas.getContext("2d");
    drawGuide(guideCtx, hanzi, CANVAS_SIZE);

    const guideData = guideCtx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
    const drawData = layer.getContext("2d").getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;

    let guidePixels = 0;
    let matchedPixels = 0;
    for (let i = 3; i < guideData.length; i += 4) {
      if (guideData[i] > 40) {
        guidePixels += 1;
        if (drawData[i] > 60) matchedPixels += 1;
      }
    }
    const ratio = guidePixels === 0 ? 0 : Math.min(1, matchedPixels / guidePixels);
    setCoverage(ratio);
    playChineseTTS(hanzi);
  };

  const message = coverage === null
    ? "ลากตามรอยตัวอักษรสีทอง แล้วกด 'ตรวจผล'"
    : coverage >= 0.65
      ? "ยอดเยี่ยม! ลากได้ใกล้เคียงมาก"
      : coverage >= 0.35
        ? "พอใช้ได้ ลองเขียนซ้ำให้ชัดขึ้น"
        : "ยังต่างจากตัวเขียนจริง ดูตัวอย่างแล้วลองใหม่";

  return (
    <section className="g2-game-panel g2-writing-game" aria-label="ฝึกเขียนตัวอักษรจีน">
      <header className="g2-game-topbar">
        <div>
          <p className="g2-game-kicker">米字格 · ฝึกเขียน</p>
          <h2 className="g2-game-title">เขียนตามรอยตัวอักษร</h2>
        </div>
        {selected && (
          <div className="g2-game-stats">
            <span>คำ <b>{selected.hanzi}</b></span>
            <span>ขีด <b>{hasData ? strokeCountOf(hanzi) : "?"}</b></span>
          </div>
        )}
      </header>

      <div className="g2-writing-select" role="group" aria-label="เลือกคำศัพท์">
        {sortedByLevel.map(({ level, items }) => (
          <div className="g2-writing-level" key={level}>
            <span className="g2-writing-level-label">{level}</span>
            <div className="g2-writing-chips">
              {items.map((word) => (
                <button
                  type="button"
                  key={`${word.hanzi}-${word.lessonId}`}
                  className={`g2-chip ${selected?.hanzi === word.hanzi && selected?.lessonId === word.lessonId ? "is-active" : ""}`}
                  onClick={() => setSelected(word)}
                >
                  {word.hanzi}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="g2-writing-body">
        <div className="g2-canvas-wrap">
          <canvas
            ref={canvasRef}
            width={CANVAS_SIZE}
            height={CANVAS_SIZE}
            className={`g2-writing-canvas ${isDrawing ? "is-drawing" : ""}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          />
          <p className="g2-canvas-hint">ลากบนกระดานตามรอย ใช้เมาส์หรือนิ้วก็ได้</p>
        </div>

        <aside className="g2-writing-info">
          {selected && (
            <>
              <p className="g2-writing-hanzi">{selected.hanzi}</p>
              <p className="g2-writing-pinyin">{selected.pinyin}</p>
              <p className="g2-writing-thai">{selected.thai}</p>
              {hasData && <p className="g2-writing-strokes">จำนวนขีด {strokeCountOf(hanzi)} ขีด</p>}
              {!hasData && <p className="g2-writing-strokes">ยังไม่มีข้อมูลจำนวนขีด</p>}
              {selected.example && <p className="g2-writing-example">例：{selected.example}</p>}
              <button
                type="button"
                className="g2-btn g2-btn-ghost g2-listen-row"
                onClick={() => playChineseTTS(hanzi)}
              >
                🔊 ฟังเสียงอ่าน
              </button>
            </>
          )}
        </aside>
      </div>

      {coverage !== null && (
        <div className="g2-coverage">
          <span className="g2-coverage-meter" aria-hidden="true">
            <i style={{ width: `${Math.round(coverage * 100)}%` }} />
          </span>
          <b>{Math.round(coverage * 100)}%</b> · {message}
        </div>
      )}

      <footer className="g2-game-actions">
        <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>← กลับเมนูเกม</button>
        <button type="button" className="g2-btn g2-btn-ghost" onClick={clearBoard}>ล้างกระดาน</button>
        <button type="button" className="g2-btn g2-btn-primary" onClick={checkBoard}>ตรวจผล</button>
      </footer>
    </section>
  );
}
