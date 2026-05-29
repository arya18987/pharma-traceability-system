import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import api from "../services/api";

function ProductList() {
  const [assets, setAssets] = useState([]);

  const loadAssets = async () => {
    const res = await api.get("/assets");
    setAssets(res.data);
  };

  useEffect(() => {
    loadAssets();
  }, []);

  const handleDelete = async (id) => {
    await api.delete(`/assets/${id}`);
    loadAssets();
  };

  return (
    <div className="card">
      <h1>Daftar Produk</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Status</th>
            <th>Owner</th>
            <th>QR</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {assets.map((asset) => (
            <tr key={asset.id}>
              <td>{asset.id}</td>
              <td>{asset.name}</td>
              <td>{asset.status}</td>
              <td>{asset.currentOwner}</td>
              <td>
                <QRCodeCanvas
                  value={`http://localhost:5173/tracking/${asset.id}`}
                  size={60}
                />
              </td>
              <td>
                <button
                  className="delete"
                  onClick={() =>
                    handleDelete(asset.id)
                  }
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
