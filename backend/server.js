const express = require("express");
const cors = require("cors");
const assetRoutes = require("./routes/assets");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Backend Pharma Traceability aktif" });
});

app.use("/assets", assetRoutes);

app.get("/blockchain/status", (req, res) => {
  res.json({
    mode: "Simulation",
    fabricNetwork: "Offline",
    orderer: "Offline",
    peerOrg1: "Offline",
    peerOrg2: "Offline",
    backendApi: "Online",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Backend berjalan di http://localhost:${PORT}`);
});
