package main

import (
	"encoding/json"
	"fmt"
	"time"

	"github.com/hyperledger/fabric-contract-api-go/contractapi"
)

// Asset Obat
type Asset struct {
	ID             string `json:"id"`
	Name           string `json:"name"`
	Manufacturer   string `json:"manufacturer"`
	BatchNumber    string `json:"batchNumber"`
	ExpiryDate     string `json:"expiryDate"`
	CurrentOwner   string `json:"currentOwner"`
	Status         string `json:"status"` // "manufactured", "shipped", "delivered"
	Timestamp      string `json:"timestamp"`
}

// PrivatePrice Data sensitif yang hanya bisa dilihat Org1
type PrivatePrice struct {
	AssetID   string  `json:"assetId"`
	BuyPrice  float64 `json:"buyPrice"`
	SellPrice float64 `json:"sellPrice"`
	Currency  string  `json:"currency"`
}

// SmartContract untuk traceability
type SmartContract struct {
	contractapi.Contract
}

// CreateAsset: Mendaftarkan obat baru (hanya Org1)
func (s *SmartContract) CreateAsset(ctx contractapi.TransactionContextInterface, id string, name string, batchNumber string, expiryDate string, buyPrice float64) error {
	// Verifikasi hanya Org1 yang boleh membuat asset
	clientMSP, err := ctx.GetClientIdentity().GetMSPID()
	if err != nil {
		return fmt.Errorf("gagal mendapatkan MSP: %v", err)
	}
	if clientMSP != "Org1MSP" {
		return fmt.Errorf("hanya Org1 yang boleh mendaftarkan obat baru")
	}

	// Cek apakah asset sudah ada
	exists, err := s.AssetExists(ctx, id)
	if err != nil {
		return err
	}
	if exists {
		return fmt.Errorf("asset dengan ID %s sudah ada", id)
	}

	// Buat asset publik
	asset := Asset{
		ID:           id,
		Name:         name,
		Manufacturer: "PT. Farmasi Sehat",
		BatchNumber:  batchNumber,
		ExpiryDate:   expiryDate,
		CurrentOwner: "Org1MSP",
		Status:       "manufactured",
		Timestamp:    time.Now().Format(time.RFC3339),
	}

	assetJSON, err := json.Marshal(asset)
	if err != nil {
		return err
	}

	// Simpan ke public collection
	err = ctx.GetStub().PutPrivateData("publicCollection", id, assetJSON)
	if err != nil {
		return fmt.Errorf("gagal menyimpan asset publik: %v", err)
	}

	// Simpan data harga ke private collection (hanya Org1 yang bisa akses)
	price := PrivatePrice{
		AssetID:   id,
		BuyPrice:  buyPrice,
		SellPrice: buyPrice * 1.3, // markup 30%
		Currency:  "IDR",
	}
	priceJSON, err := json.Marshal(price)
	if err != nil {
		return err
	}

	err = ctx.GetStub().PutPrivateData("priceCollection", id, priceJSON)
	if err != nil {
		return fmt.Errorf("gagal menyimpan data harga private: %v", err)
	}

	return nil
}

// TransferAsset: Transfer kepemilikan obat (dari Org1 ke Org2)
func (s *SmartContract) TransferAsset(ctx contractapi.TransactionContextInterface, id string, newOwner string) error {
	// Ambil asset dari public collection
	assetJSON, err := ctx.GetStub().GetPrivateData("publicCollection", id)
	if err != nil {
		return fmt.Errorf("gagal membaca asset: %v", err)
	}
	if assetJSON == nil {
		return fmt.Errorf("asset dengan ID %s tidak ditemukan", id)
	}

	var asset Asset
	err = json.Unmarshal(assetJSON, &asset)
	if err != nil {
		return err
	}

	// Update informasi
	asset.CurrentOwner = newOwner
	asset.Status = "delivered"
	asset.Timestamp = time.Now().Format(time.RFC3339)

	updatedAssetJSON, err := json.Marshal(asset)
	if err != nil {
		return err
	}

	// Simpan kembali ke public collection
	err = ctx.GetStub().PutPrivateData("publicCollection", id, updatedAssetJSON)
	if err != nil {
		return fmt.Errorf("gagal update asset: %v", err)
	}

	return nil
}

// GetAsset: Membaca data asset (public)
func (s *SmartContract) GetAsset(ctx contractapi.TransactionContextInterface, id string) (*Asset, error) {
	assetJSON, err := ctx.GetStub().GetPrivateData("publicCollection", id)
	if err != nil {
		return nil, fmt.Errorf("gagal membaca asset: %v", err)
	}
	if assetJSON == nil {
		return nil, fmt.Errorf("asset %s tidak ditemukan", id)
	}

	var asset Asset
	err = json.Unmarshal(assetJSON, &asset)
	if err != nil {
		return nil, err
	}

	return &asset, nil
}

// GetAssetPrice (Private - hanya Org1 yang bisa akses)
func (s *SmartContract) GetAssetPrice(ctx contractapi.TransactionContextInterface, id string) (*PrivatePrice, error) {
	priceJSON, err := ctx.GetStub().GetPrivateData("priceCollection", id)
	if err != nil {
		return nil, fmt.Errorf("gagal membaca data harga: %v", err)
	}
	if priceJSON == nil {
		return nil, fmt.Errorf("data harga untuk asset %s tidak ditemukan", id)
	}

	var price PrivatePrice
	err = json.Unmarshal(priceJSON, &price)
	if err != nil {
		return nil, err
	}

	return &price, nil
}

// GetAssetHistory: Melihat histori lengkap asset
func (s *SmartContract) GetAssetHistory(ctx contractapi.TransactionContextInterface, id string) ([]interface{}, error) {
	historyIterator, err := ctx.GetStub().GetHistoryForKey(id)
	if err != nil {
		return nil, fmt.Errorf("gagal membaca histori: %v", err)
	}
	defer historyIterator.Close()

	var history []interface{}
	for historyIterator.HasNext() {
		modification, err := historyIterator.Next()
		if err != nil {
			return nil, err
		}

		var asset Asset
		err = json.Unmarshal(modification.Value, &asset)
		if err != nil {
			// Jika bukan asset, coba sebagai private data
			var price PrivatePrice
			err = json.Unmarshal(modification.Value, &price)
			if err == nil {
				history = append(history, map[string]interface{}{
					"txId":      modification.TxId,
					"timestamp": modification.Timestamp,
					"data":      price,
					"isPrivate": true,
				})
				continue
			}
		}

		history = append(history, map[string]interface{}{
			"txId":      modification.TxId,
			"timestamp": modification.Timestamp,
			"data":      asset,
			"isPrivate": false,
		})
	}

	return history, nil
}

// AssetExists: Cek apakah asset sudah ada
func (s *SmartContract) AssetExists(ctx contractapi.TransactionContextInterface, id string) (bool, error) {
	assetJSON, err := ctx.GetStub().GetPrivateData("publicCollection", id)
	if err != nil {
		return false, fmt.Errorf("gagal membaca asset: %v", err)
	}
	return assetJSON != nil, nil
}

// QueryAssetsByOwner: Rich query menggunakan CouchDB
func (s *SmartContract) QueryAssetsByOwner(ctx contractapi.TransactionContextInterface, owner string) ([]*Asset, error) {
	queryString := fmt.Sprintf(`{"selector":{"currentOwner":"%s"}}`, owner)
	
	resultsIterator, err := ctx.GetStub().GetPrivateDataQueryResult("publicCollection", queryString)
	if err != nil {
		return nil, fmt.Errorf("gagal query: %v", err)
	}
	defer resultsIterator.Close()

	var assets []*Asset
	for resultsIterator.HasNext() {
		queryResult, err := resultsIterator.Next()
		if err != nil {
			return nil, err
		}
		var asset Asset
		err = json.Unmarshal(queryResult.Value, &asset)
		if err != nil {
			return nil, err
		}
		assets = append(assets, &asset)
	}

	return assets, nil
}

func main() {
	chaincode, err := contractapi.NewChaincode(&SmartContract{})
	if err != nil {
		fmt.Printf("Error membuat chaincode: %s", err.Error())
		return
	}

	if err := chaincode.Start(); err != nil {
		fmt.Printf("Error menjalankan chaincode: %s", err.Error())
	}
}
