const assetService = require("../services/assetService");

const getAssets = (req, res) => {
  res.json(assetService.getAllAssets());
};

const getAsset = (req, res) => {
  const asset = assetService.getAssetById(req.params.id);

  if (!asset) {
    return res.status(404).json({
      success: false,
      message: "Asset tidak ditemukan",
    });
  }

  res.json({
    success: true,
    data: asset,
  });
};

const createAsset = (req, res) => {
  const { id, name, batchNumber, expiryDate } = req.body;

  if (!id || !name || !batchNumber || !expiryDate) {
    return res.status(400).json({
      success: false,
      message: "ID, nama obat, nomor batch, dan tanggal expired wajib diisi",
    });
  }

  const existingAsset = assetService.getAssetById(id);

  if (existingAsset) {
    return res.status(409).json({
      success: false,
      message: "Asset dengan ID tersebut sudah ada",
    });
  }

  const asset = assetService.createAsset(req.body);

  res.status(201).json({
    success: true,
    message: "Asset berhasil dibuat",
    data: asset,
  });
};

const updateAsset = (req, res) => {
  const asset = assetService.updateAssetStatus(req.params.id, req.body);

  if (!asset) {
    return res.status(404).json({
      success: false,
      message: "Asset tidak ditemukan",
    });
  }

  res.json({
    success: true,
    message: "Asset berhasil diperbarui",
    data: asset,
  });
};

const deleteAsset = (req, res) => {
  const deleted = assetService.deleteAsset(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: "Asset tidak ditemukan",
    });
  }

  res.json({
    success: true,
    message: "Asset berhasil dihapus",
  });
};

const getAssetHistory = (req, res) => {
  const history = assetService.getHistoryByAssetId(req.params.id);

  res.json({
    success: true,
    data: history,
  });
};

module.exports = {
  getAssets,
  getAsset,
  createAsset,
  updateAsset,
  deleteAsset,
  getAssetHistory,
};
