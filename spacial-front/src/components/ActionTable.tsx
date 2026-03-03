import "../styles/ActionTable.css";
import type { IAction } from "../App";

interface IProps {
  actions: IAction[];
}

const ActionTable: React.FC<IProps> = ({ actions }) => {
  const formatTimestamp = (ts: number | string | Date) => {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      fractionalSecondDigits: 1,
    }).format(new Date(ts));
  };

  return (
    <div className="action-table-container">
      <table>
        <thead>
          <tr>
            <th className="col-time">Time</th>
            <th className="col-type">Action</th>
            <th className="col-details">Details</th>
          </tr>
        </thead>
        <tbody>
          {[...actions].reverse().map((action, index) => (
            <tr key={index}>
              <td title={new Date(action.timestamp).toLocaleString()}>
                {formatTimestamp(action.timestamp)}
              </td>
              <td style={{ fontWeight: 'bold' }}>{action.type}</td>
              <td className="details-cell">
                <code title={JSON.stringify(action.details, null, 2)}>
                  {JSON.stringify(action.details)}
                </code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ActionTable;