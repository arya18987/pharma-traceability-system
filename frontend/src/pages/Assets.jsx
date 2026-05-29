import { useEffect, useState } from "react";
import api from "../services/api";

function Assets({ setTotalAssets }) {
  const [assets, setAssets] = useState([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    manufacturer: "",
    batchNumber: "",
    expiryDate: "",
    currentOwner: "Org1MSP",
    status: "manufactured",
    location: "Gudang Produksi",
  });

  const loadAssets = async () => {
    const res = await api.get("/assets");
    setAssets(res.data);
    setTotalAssets(res.data.length);
  };

  useEffect(() => {
    loadAssets();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/assets", form);

    setForm({
      id: "",
      name: "",
      manufacturer: "",
      batchNumber: "",
      expiryDate: "",
      currentOwner: "Org1MSP",
      status: "manufactured",
      location: "Gudang Produksi",
    });

    loadAssets();
  };

  const handleDelete = async (id) => {
    await api.delete(`/assets/${id}`);
    loadAssets();
  };

  return (
    <div className="card">
      <h2>Tambah Produk Obat</h2>

      <form onSubmit={handleSubmit} className="form">
        <input name="id" placeholder="ID Produk" value={form.id} onChange={handleChange} required />
        <input name="name" placeholder="Nama Obat" value={form.name} onChange={handleChange} required />
        <input name="manufacturer" placeholder="Manufacturer" value={form.manufacturer} onChange={handleChange} />
        <input name="batchNumber" placeholder="Nomor Batch" value={form.batchNumber} onChange={handleChange} required />
        <input type="date" name="expiryDate" value={form.expiryDate} onChange={handleChange} required />
        <input name="location" placeholder="Lokasi" value={form.location} onChange={handleChange} />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="manufactured">Manufactured</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
        </select>

        <button type="submit">Tambah Produk</button>
      </form>

      <h2>Daftar Produk</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Batch</th>
            <th>Expired</th>
            <th>Owner</th>
            <th>Status</th>
            <th>Lokasi</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr key={asset.id}>
              <td>{asset.id}</td>
              <td>{asset.name}</td>
              <td>{asset.batchNumber}</td>
              <td>{asset.expiryDate}</td>
              <td>{asset.currentOwner}</td>
              <td>{asset.status}</td>
              <td>{asset.location}</td>
              <td>
                <button className="delete" onClick={() => handleDelete(asset.id)}>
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

export default Assets;