import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>💊 Pharma Chain</h2>

      <nav>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/add-product">Tambah Produk</NavLink>
        <NavLink to="/products">Daftar Produk</NavLink>
        <NavLink to="/tracking">Tracking Produk</NavLink>
        <NavLink to="/history">Riwayat Transaksi</NavLink>
        <NavLink to="/scan-qr">Scan QR</NavLink>
        <NavLink to="/blockchain-status">Blockchain Status</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
