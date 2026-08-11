import { useEffect, useMemo, useRef, useState } from "react";

import { playChineseTTS, playSynthSound } from "../../../shared/features/games/gameSound.js";
import { hasStrokeData, strokeCountOf } from "./strokeCount.js";
import "./group2-game-polish.css";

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
  ctx.stroke();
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
  const historyRef = useRef([]);
  const drawingRef = useRef(false);
  const [selected, setSelected] = useState(words[0] || null);
  const [coverage, setCoverage] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasInk, setHasInk] = useState(false);
  const [historySize, setHistorySize] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [bestCoverage, setBestCoverage] = useState(0);
  const [completedWords, setCompletedWords] = useState(new Set());

  const hanzi = selected?.hanzi || "";
  const hasData = hasStrokeData(hanzi);
  const selectedKey = selected ? `${selected.hanzi}-${selected.lessonId}` : "";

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
    historyRef.current = [];
    setHistorySize(0);
    setHasInk(false);
    setCoverage(null);
    return undefined;
  }, [hanzi, selected]);

  const redraw = () => {
    const canvas = canvasRef.current;
    const layer = drawLayerRef.current;
    if (!canvas || !layer) return;
    const ctx = canvas.getContext("2d");
    drawGrid(ctx, CANVAS_SIZE);
    drawGuide(ctx, hanzi, CANVAS_SIZE);
    ctx.drawImage(layer, 0, 0);
  };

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
    historyRef.current.push(ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE));
    if (historyRef.current.length > 20) historyRef.current.shift();
    setHistorySize(historyRef.current.length);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 14;
    ctx.strokeStyle = "rgba(43, 36, 28, 0.95)";
    const point = toLocalPoint(event);
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
    ctx.lineTo(point.x + 0.01, point.y + 0.01);
    ctx.stroke();
    redraw();
    drawingRef.current = true;
    setIsDrawing(true);
    setHasInk(true);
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
    redraw();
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

  const clearBoard = () => {
    const layer = drawLayerRef.current;
    if (!layer) return;
    layer.getContext("2d").clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    historyRef.current = [];
    setHistorySize(0);
    setHasInk(false);
    redraw();
    setCoverage(null);
  };

  const undoStroke = () => {
    const layer = drawLayerRef.current;
    const previous = historyRef.current.pop();
    if (!layer || !previous) return;
    layer.getContext("2d").putImageData(previous, 0, 0);
    setHistorySize(historyRef.current.length);
    setHasInk(historyRef.current.length > 0);
    setCoverage(null);
    redraw();
  };

  const checkBoard = () => {
    const layer = drawLayerRef.current;
    const canvas = canvasRef.current;
    if (!layer || !canvas || !hasInk) return;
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
    setAttempts((current) => current + 1);
    setBestCoverage((current) => Math.max(current, ratio));
    if (ratio >= 0.65) {
      setCompletedWords((current) => new Set(current).add(selectedKey));
      playSynthSound("correct");
    } else {
      playSynthSound("wrong");
    }
    playChineseTTS(hanzi);
  };

  const selectNextWord = () => {
    if (!words.length) return;
    const currentIndex = words.findIndex((word) => `${word.hanzi}-${word.lessonId}` === selectedKey);
    setSelected(words[(currentIndex + 1) % words.length]);
  };

  const starCount = coverage === null ? 0 : coverage >= 0.75 ? 3 : coverage >= 0.5 ? 2 : 1;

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
            <span>ฝึกสำเร็จ <b>{completedWords.size} คำ</b></span>
            <span>สถิติ <b>{Math.round(bestCoverage * 100)}%</b></span>
            <span>ลองแล้ว <b>{attempts} ครั้ง</b></span>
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
                  aria-pressed={selected?.hanzi === word.hanzi && selected?.lessonId === word.lessonId}
                >
                  {completedWords.has(`${word.hanzi}-${word.lessonId}`) && <span aria-hidden="true">✓ </span>}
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
          <p className="g2-canvas-hint">ลากตามรอยสีทองบนกระดาน · ใช้เมาส์หรือนิ้วก็ได้</p>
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
              <div className="g2-writing-mission">
                <span>ภารกิจ</span>
                <b>เขียนให้ได้อย่างน้อย 65%</b>
              </div>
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
        <div className={`g2-writing-result ${coverage >= 0.65 ? "is-success" : "is-practice"}`} role="status" aria-live="polite">
          <div className="g2-writing-score">
            <strong>{Math.round(coverage * 100)}%</strong>
            <div>
              <div className="g2-result-stars" aria-label={`ได้ ${starCount} ดาว`}>
                {[1, 2, 3].map((star) => <span key={star} className={star <= starCount ? "is-earned" : ""}>★</span>)}
              </div>
              <p>{message}</p>
            </div>
          </div>
          <span className="g2-coverage-meter" aria-hidden="true">
            <i style={{ width: `${Math.round(coverage * 100)}%` }} />
          </span>
        </div>
      )}

      <footer className="g2-game-actions">
        <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>← กลับเมนูเกม</button>
        <button type="button" className="g2-btn g2-btn-ghost" onClick={undoStroke} disabled={historySize === 0}>↶ ย้อนเส้นล่าสุด</button>
        <button type="button" className="g2-btn g2-btn-ghost" onClick={clearBoard}>ล้างกระดาน</button>
        <button type="button" className="g2-btn g2-btn-primary" onClick={checkBoard} disabled={!hasInk}>ตรวจผล</button>
        {coverage >= 0.65 && (
          <button type="button" className="g2-btn g2-btn-primary g2-next-word" onClick={selectNextWord}>คำถัดไป →</button>
        )}
      </footer>
    </section>
  );
}
