# **P9 – API Integration (Node.js Modular Architecture)**

Backend Node.js modular untuk integrasi API eksternal (REST Countries & OpenWeatherMap).
Proyek ini dibangun untuk memenuhi Praktikum #9 Web Service Engineering — 20251, dengan arsitektur terstruktur menggunakan **routes → controllers → services → middleware → utils → docs**, serta dokumentasi API berbasis Swagger.

---

## 🚀 **Fitur Utama**

* Integrasi API REST Countries (all, region, name)
* Integrasi OpenWeatherMap dengan API Key dari `.env`
* Struktur modular profesional
* Caching otomatis menggunakan NodeCache
* Logging request menggunakan Morgan
* Error handler global rapi (400 / 404 / 500)
* Swagger UI (OpenAPI 3.0)
* Response cepat & stabil

---

## 📁 **Struktur Folder**

Diambil dari panduan modul praktikum (hal. 3) 

```
P9-API-Integration-NimAnda/
│── server.js
│── package.json
│── .env
│── src/
│   ├── routes/
│   │   ├── countries.routes.js
│   │   └── weather.routes.js
│   ├── controllers/
│   │   ├── countries.controller.js
│   │   └── weather.controller.js
│   ├── services/
│   │   ├── countries.service.js
│   │   └── weather.service.js
│   ├── middleware/
│   │   ├── error.middleware.js
│   │   └── notfound.middleware.js
│   ├── utils/
│   │   ├── cache.js
│   │   └── httpClient.js
│   └── docs/
│       └── openapi.js
└── README.md
```

---

## 🛠 **Instalasi**

### 1️⃣ Clone Repository

```
git clone https://github.com/username/reponame.git
cd reponame
```

### 2️⃣ Install Dependencies

(hal. 3 — install express, axios, morgan, node-cache, swagger-ui, dotenv)


```
npm install
```

---

## 🔑 **Konfigurasi Environment (.env)**

Isi file `.env` seperti:

```
OWM_API_KEY=your_api_key_here
PORT=3000
```

API key didapat dari instruksi modul (hal. 8) 

---

## ▶️ **Menjalankan Server**

```
npm start
```

Jika berjalan normal:

```
Server running at http://localhost:3000
```

---

## 📚 **Endpoint API**

### 🌍 1. Countries API

| Endpoint                              | Deskripsi                       |
| ------------------------------------- | ------------------------------- |
| **GET /api/countries**                | Ambil semua negara              |
| **GET /api/countries/region/:region** | Ambil negara berdasarkan region |
| **GET /api/countries/name/:name**     | Cari negara berdasarkan nama    |

Contoh:

* `/api/countries`
* `/api/countries/region/asia`
* `/api/countries/name/indonesia`

---

### 🌦 2. Weather API

| Endpoint                           | Deskripsi                                         |
| ---------------------------------- | ------------------------------------------------- |
| **GET /api/weather?city=NamaKota** | Ambil cuaca berdasarkan nama kota (butuh API key) |

Contoh:

* `/api/weather?city=Palangkaraya`

---

## 📄 **Dokumentasi Swagger**

Swagger UI tersedia di:

👉 **[http://localhost:3000/docs](http://localhost:3000/docs)**

Dibangun menggunakan OpenAPI 3.0 sesuai modul (hal. 5)


---

## ⚙️ **Fitur Teknis**

### ✔ Caching

* Menggunakan NodeCache
* TTL default: 60 detik
* TTL khusus weather: 300 detik (5 menit)

### ✔ Error Handling

* 404 Not Found Middleware
* Error middleware global:

  * menangkap axios error
  * response JSON rapi

### ✔ Logging

* Morgan (mode: dev)

---

## 🧪 **Checklist Praktikum**

Mengacu pada halaman 9 modul praktikum:


* [✔] Struktur modular berjalan
* [✔] Logging dengan Morgan
* [✔] Caching aktif
* [✔] Error handler global
* [✔] Swagger UI tampil
* [✔] Semua endpoint merespons `200 OK`

---

## ❗ Troubleshooting

**Error:**
`EADDRINUSE: port 3000 already in use`
(Lihat solusi resmi dari modul hal. 9) 

**Solusi:**

1. Cek proses yang memakai port 3000

   ```
   netstat -ano | findstr :3000
   ```
2. Hentikan proses berdasarkan PID:

   ```
   taskkill /PID <pid> /F
   ```

---

## 📌 Lisensi

MIT License
