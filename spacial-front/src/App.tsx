import {useState} from "react";
import "./App.css";
import ZoomViewer from "./components/ZoomViewer";
import ActionTable from "./components/ActionTable";

export interface IAction {
  timestamp: number;
  type: string;
  details: any;
}

function App() {
  const [actions, setActions] = useState<IAction[]>([]);
  const handleLog = (type: string, details: any) => {
    setActions(prev => [...prev, { timestamp: Date.now(), type, details }]);
  }

  return (
    <div className="page">
      <h1 className="title">Viewer</h1>
      <div className="container">
        <ZoomViewer onLog={handleLog} />
        <ActionTable actions={actions} />
      </div>
    </div>
  );
}

export default App;
