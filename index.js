/* Memanggil file YAML */
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const swaggerDocument = YAML.load('./swagger.yaml');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ---- Swagger UI ----
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// ---- Dummy Data ----
let siswa = [
  {
    id: 1,
    nama: "Morela Sinorame",
    jurusan: "SIJA",
    absen: 10,
    kelas: "12 RPL 1",
    alamat: "Jl. Merdeka No. 10, Surabaya",
    telpon: "081234567890",
    email: "budi@example.com",
    tanggal_lahir: "2006-05-17",
    jenis_kelamin: "Laki-laki"
  }
];

// ---- Endpoint API ----

// 1️⃣ /halo
app.get('/halo', (req, res) => {
  res.json({ pesan: "Halo dari API Sekolah!" });
});

// 2️⃣ /siswa
app.get('/siswa', (req, res) => {
  res.json(siswa);
});

// 3️⃣ /siswa/:id
app.get('/siswa/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const data = siswa.find(s => s.id === id);
  if (data) res.json(data);
  else res.status(404).json({ pesan: "Siswa tidak ditemukan" });
});

// 4️⃣ POST /siswa
app.post('/siswa', (req, res) => {
  const newSiswa = { id: siswa.length + 1, ...req.body };
  siswa.push(newSiswa);
  res.status(201).json(newSiswa);
});

// 5️⃣ PUT /siswa/:id
app.put('/siswa/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = siswa.findIndex(s => s.id === id);
  if (index !== -1) {
    siswa[index] = { id, ...req.body };
    res.json(siswa[index]);
  } else {
    res.status(404).json({ pesan: "Siswa tidak ditemukan" });
  }
});

// 6️⃣ DELETE /siswa/:id
app.delete('/siswa/:id', (req, res) => {
  const id = parseInt(req.params.id);
  siswa = siswa.filter(s => s.id !== id);
  res.status(204).send();
});

// ---- Jalankan Server ----
app.listen(3000, () => {
  console.log('Server aktif di http://localhost:3000');
  console.log('Swagger UI: http://localhost:3000/api-docs');
});
