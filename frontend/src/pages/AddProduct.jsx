import { useState } from "react";
import api from "../services/api";

function AddProduct() {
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

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/assets", form);

    alert("Produk berhasil ditambahkan");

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
  };

  return (
    <div className="card">
      <h1>Tambah Produk</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          name="id"
          placeholder="ID Produk"
          value={form.id}
          onChange={handleChange}
          required
        />

        <input
          name="name"
          placeholder="Nama Obat"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="manufacturer"
          placeholder="Manufacturer"
          value={form.manufacturer}
          onChange={handleChange}
        />

        <input
          name="batchNumber"
          placeholder="Nomor Batch"
          value={form.batchNumber}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="expiryDate"
          value={form.expiryDate}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Lokasi"
          value={form.location}
          onChange={handleChange}
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="manufactured">
            Manufactured
          </option>
          <option value="shipped">
            Shipped
          </option>
          <option value="delivered">
            Delivered
          </option>
        </select>

        <button type="submit">
          Simpan Produk
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
