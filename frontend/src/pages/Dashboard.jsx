import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    api.get("/assets").then((res) => setAssets(res.data));
  }, []);

  const delivered = assets.filter(
    (a) => a.status === "delivered"
  ).length;

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="stats">
        <div className="card">
          <h3>Total Produk</h3>
          <p>{assets.length}</p>
        </div>

        <div className="card">
          <h3>Produk Aktif</h3>
          <p>{assets.length - delivered}</p>
        </div>

        <div className="card">
          <h3>Delivered</h3>
          <p>{delivered}</p>
        </div>

        <div className="card">
          <h3>Blockchain</h3>
          <p>Simulation</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
