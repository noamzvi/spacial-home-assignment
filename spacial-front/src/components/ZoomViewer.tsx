import plan from "../assets/plan-image.png";
import "../styles/ZoomViewer.css";
import { useViewer } from "../hooks/useViewer";

interface IProps {
    onLog: (type: string, details: any) => void;
}

const ZoomViewer: React.FC<IProps> = (props) => {
  const {
    state,
    isPanning,
    handleWheel,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    reset,
  } = useViewer(0.25, 5, props.onLog);

  return (
    <div
      className="viewer-container"
      onWheel={(e) => handleWheel(e, e.currentTarget.getBoundingClientRect())}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onDoubleClick={reset}
    >
      <img
        className="image-viewer"
        src={plan}
        style={{
          transform: `translate(${state.offset.x}px, ${state.offset.y}px) scale(${state.scale})`,
          transformOrigin: "0 0",
          cursor: isPanning.current ? "grabbing" : "grab",
        }}
        draggable={false}
      />
    </div>
  );
};

export default ZoomViewer;
