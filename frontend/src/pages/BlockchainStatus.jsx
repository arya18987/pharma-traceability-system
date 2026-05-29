import { useEffect, useState } from "react";
import api from "../services/api";

function BlockchainStatus() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    api.get("/blockchain/status").then((res) => {
      setStatus(res.data);
    });
  }, []);

  return (
    <div className="card">
      <h1>Blockchain Status</h1>

      {!status ? (
        <p>Loading...</p>
      ) : (
        <div className="status-list">
          <div className="status-item">
            <span>Mode</span>
            <b className="warning">{status.mode}</b>
          </div>

          <div className="status-item">
            <span>Fabric Network</span>
            <b className="offline">{status.fabricNetwork}</b>
          </div>

          <div className="status-item">
            <span>Orderer</span>
            <b className="offline">{status.orderer}</b>
          </div>

          <div className="status-item">
            <span>Peer Org1</span>
            <b className="offline">{status.peerOrg1}</b>
          </div>

          <div className="status-item">
            <span>Peer Org2</span>
            <b className="offline">{status.peerOrg2}</b>
          </div>

          <div className="status-item">
            <span>Backend API</span>
            <b className="online">{status.backendApi}</b>
          </div>
        </div>
      )}
    </div>
  );
}

export default BlockchainStatus;
