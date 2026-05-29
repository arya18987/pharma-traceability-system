import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function Tracking() {
  const { id } = useParams();
  const [searchId, setSearchId] = useState(id || "");
  const [asset, setAsset] = useState(null);
  const [error, setError] = useState("");

  const handleTrack = async (e) => {
    e.preventDefault();
    setError("");
    setAsset(null);

    try {
      const res = await api.get(`/assets/${searchId}`);
      setAsset(res.data.data);
    } catch {
      setError("Produk tidak ditemukan");
    }
  };

  const updateStatus = async (status, owner, location) => {
    await api.put(`/assets/${asset.id}`, {
      status,
      currentOwner: owner,
      location,
    });

    const res = await api.get(`/assets/${asset.id}`);
    setAsset(res.data.data);
    alert("Status produk berhasil diperbarui");
  };

  return (
    <div className="card">
      <h1>Tracking Produk</h1>

      <form className="form-inline" onSubmit={handleTrack}>
        <input
          placeholder="Masukkan ID Produk"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          required
        />
        <button type="submit">Lacak</button>
      </form>

      {error && <p className="error">{error}</p>}

      {asset && (
        <div className="tracking-card">
          <h2>{asset.name}</h2>
          <p><b>ID:</b> {asset.id}</p>
          <p><b>Batch:</b> {asset.batchNumber}</p>
          <p><b>Expired:</b> {asset.expiryDate}</p>
          <p><b>Manufacturer:</b> {asset.manufacturer}</p>
          <p><b>Owner:</b> {asset.currentOwner}</p>
          <p><b>Status:</b> {asset.status}</p>
          <p><b>Lokasi:</b> {asset.location}</p>

          <div className="button-group">
            <button
              onClick={() =>
                updateStatus("manufactured", "Org1MSP", "Gudang Produksi")
              }
            >
              Manufactured
            </button>

            <button
              onClick={() =>
                updateStatus("shipped", "Distributor", "Gudang Distributor")
              }
            >
              Shipped
            </button>

            <button
              onClick={() =>
                updateStatus("delivered", "Apotek", "Apotek Tujuan")
              }
            >
              Delivered
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tracking;
