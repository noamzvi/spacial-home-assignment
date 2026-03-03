import { useState, useCallback, useRef } from "react";

interface Position {
  x: number;
  y: number;
}
interface ViewerState {
  scale: number;
  offset: Position;
}

export const useViewer = (
  minScale = 0.25,
  maxScale = 5,
  onLog: (type: string, details: any) => void,
) => {
  const [state, setState] = useState<ViewerState>({
    scale: 1,
    offset: { x: 0, y: 0 },
  });
  const isPanning = useRef(false);
  const startPanPos = useRef<Position>({ x: 0, y: 0 });
  const startPanOffset = useRef<Position>({ x: 0, y: 0 });
  const hasMovedDuringPan = useRef(false);
  const lastOffset = useRef<Position>({ x: 0, y: 0 });
  const zoomTimer = useRef<number | null>(null);
  const zoomStartScale = useRef<number | null>(null);
  const zoomLastScale = useRef<number | null>(null);

  // Zoom Logic
  const handleWheel = useCallback(
    (e: React.WheelEvent, containerRect: DOMRect) => {
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      const newScale = Math.min(
        Math.max(state.scale * delta, minScale),
        maxScale,
      );

      // Limit reached
      if (newScale === state.scale) return;

      // Cursor position relative to container
      const px = e.clientX - containerRect.left;
      const py = e.clientY - containerRect.top;

      // Zoom-at-point formula
      const newOffset = {
        x: px - (px - state.offset.x) * (newScale / state.scale),
        y: py - (py - state.offset.y) * (newScale / state.scale),
      };

      setState({ scale: newScale, offset: newOffset });

      // Debounce logging: accumulate start and last scales, log once after scrolling stops
      if (zoomTimer.current != null) {
        window.clearTimeout(zoomTimer.current);
      } else {
        // first wheel in this sequence - record starting scale
        zoomStartScale.current = state.scale;
      }

      zoomLastScale.current = newScale;
      zoomTimer.current = window.setTimeout(() => {
        const start = zoomStartScale.current ?? newScale;
        const end = zoomLastScale.current ?? newScale;
        if (end !== start) {
          onLog(end > start ? "Zoom In" : "Zoom Out", {
            from: start.toFixed(2),
            to: end.toFixed(2),
          });
        }
        zoomTimer.current = null;
        zoomStartScale.current = null;
        zoomLastScale.current = null;
      }, 150);
    },
    [state, onLog, minScale, maxScale],
  );

  // Pan Logic
  const handleMouseDown = (e: React.MouseEvent) => {
    // Ignore double-clicks
    if (e.detail === 2) {
      isPanning.current = false;
      return;
    }

    isPanning.current = true;
    startPanPos.current = {
      x: e.clientX - state.offset.x,
      y: e.clientY - state.offset.y,
    };
    startPanOffset.current = state.offset;
    hasMovedDuringPan.current = false;
    lastOffset.current = state.offset;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPanning.current) return;

    const newOffset = {
      x: e.clientX - startPanPos.current.x,
      y: e.clientY - startPanPos.current.y,
    };

    // If this is the first movement since mousedown, check for movement
    if (!hasMovedDuringPan.current) {
      const dx = newOffset.x - startPanOffset.current.x;
      const dy = newOffset.y - startPanOffset.current.y;
      if (dx === 0 && dy === 0) {
        // No meaningful movement yet; don't update state or log.
        return;
      }

      hasMovedDuringPan.current = true;
      // Log start here instead of onMouseDown, so we only log if there was actual movement
      onLog("Pan Started", { from: startPanOffset.current });
    }

    lastOffset.current = newOffset;
    setState((prev) => ({ ...prev, offset: newOffset }));
  };

  const handleMouseUp = () => {
    if (isPanning.current) {
      isPanning.current = false;
      // Only log "Pan Ended" if there was movement
      if (hasMovedDuringPan.current) {
        onLog("Pan Ended", { finalOffset: lastOffset.current || state.offset });
      }
    }
  };

  const reset = () => {
    setState({ scale: 1, offset: { x: 0, y: 0 } });
    onLog("Center Reset", { scale: 1, offset: { x: 0, y: 0 } });
  };

  return {
    state,
    isPanning,
    handleWheel,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    reset,
  };
};
