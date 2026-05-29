import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddProduct";
import ProductList from "./pages/ProductList";
import Tracking from "./pages/Tracking";
import History from "./pages/History";
import ScanQR from "./pages/ScanQR";
import BlockchainStatus from "./pages/BlockchainStatus";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/tracking/:id" element={<Tracking />} />
            <Route path="/history" element={<History />} />
            <Route path="/scan-qr" element={<ScanQR />} />
            <Route path="/blockchain-status" element={<BlockchainStatus />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
