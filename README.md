# Pharma Traceability System

Sistem pelacakan produk farmasi berbasis Hyperledger Fabric, Express.js, dan React.js.

## Fitur

* Dashboard
* Tambah Produk
* Daftar Produk
* Tracking Produk
* Riwayat Transaksi
* Scan QR
* Blockchain Status

## Teknologi

### Frontend

* React.js
* React Router DOM
* Axios
* QRCode React

### Backend

* Node.js
* Express.js
* CORS

### Blockchain

* Hyperledger Fabric 2.5
* CouchDB
* Fabric CA

## Struktur Proyek

```text
fabric-pharma/
│
├── backend/
├── frontend/
├── chaincode/
├── crypto-config/
├── channel-artifacts/
└── docker-compose.yaml
```

## Instalasi

### Backend

```bash
cd backend
npm install
node server.js
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Endpoint API

### Asset

```http
GET /assets
GET /assets/:id
POST /assets
PUT /assets/:id
DELETE /assets/:id
```

### History

```http
GET /assets/:id/history
```

### Blockchain Status

```http
GET /blockchain/status
```

## Demo Alur

1. Tambah Produk
2. Lihat Daftar Produk
3. Tracking Produk
4. Update Status
5. Lihat Riwayat Transaksi

## Status Implementasi

### Berhasil

* Frontend React
* Backend Express
* Tracking Produk
* Riwayat Transaksi
* QR Code

### Dalam Pengembangan

* Integrasi Hyperledger Fabric SDK
* Deployment Chaincode
* Private Data Collection

## Author

Arya Adani dan Tim
