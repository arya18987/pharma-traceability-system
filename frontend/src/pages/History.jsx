import { useState } from "react";
import api from "../services/api";

function History() {
  const [assetId, setAssetId] = useState("");
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  const loadHistory = async (e) => {
    e.preventDefault();
    setError("");
    setHistory([]);

    try {
      const res = await api.get(`/assets/${assetId}/history`);
      setHistory(res.data.data);
    } catch {
      setError("Riwayat tidak ditemukan");
    }
  };

  return (
    <div className="card">
      <h1>Riwayat Transaksi</h1>

      <form className="form-inline" onSubmit={loadHistory}>
        <input
          placeholder="Masukkan ID Produk"
          value={assetId}
          onChange={(e) => setAssetId(e.target.value)}
          required
        />
        <button type="submit">Lihat Riwayat</button>
      </form>

      {error && <p className="error">{error}</p>}

      <div className="timeline">
        {history.map((item, index) => (
          <div className="timeline-item" key={index}>
            <h3>{item.action}</h3>
            <p><b>Status:</b> {item.status}</p>
            <p><b>Owner:</b> {item.owner}</p>
            <p><b>Lokasi:</b> {item.location}</p>
            <p><b>Waktu:</b> {item.timestamp}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;
