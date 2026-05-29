let assets = [];
let histories = [];

const getAllAssets = () => assets;

const getAssetById = (id) => assets.find((asset) => asset.id === id);

const getHistoryByAssetId = (id) => histories.filter((h) => h.assetId === id);

const createAsset = (data) => {
  const asset = {
    id: data.id,
    name: data.name,
    manufacturer: data.manufacturer || "PT. Farmasi Sehat",
    batchNumber: data.batchNumber,
    expiryDate: data.expiryDate,
    currentOwner: data.currentOwner || "Org1MSP",
    status: data.status || "manufactured",
    location: data.location || "Gudang Produksi",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  };

  assets.push(asset);

  histories.push({
    assetId: asset.id,
    action: "CREATE_ASSET",
    status: asset.status,
    owner: asset.currentOwner,
    location: asset.location,
    timestamp: new Date().toISOString(),
  });

  return asset;
};

const updateAssetStatus = (id, data) => {
  const asset = getAssetById(id);
  if (!asset) return null;

  asset.status = data.status || asset.status;
  asset.currentOwner = data.currentOwner || asset.currentOwner;
  asset.location = data.location || asset.location;
  asset.updatedAt = new Date().toISOString();

  histories.push({
    assetId: id,
    action: "UPDATE_STATUS",
    status: asset.status,
    owner: asset.currentOwner,
    location: asset.location,
    timestamp: new Date().toISOString(),
  });

  return asset;
};

const deleteAsset = (id) => {
  const index = assets.findIndex((asset) => asset.id === id);
  if (index === -1) return false;

  assets.splice(index, 1);
  histories = histories.filter((h) => h.assetId !== id);

  return true;
};

module.exports = {
  getAllAssets,
  getAssetById,
  getHistoryByAssetId,
  createAsset,
  updateAssetStatus,
  deleteAsset,
};
