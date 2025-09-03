const express = require("express");
const multer = require("multer");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static("uploads"));

// Multer config untuk upload gambar
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage: storage });

/* =============================
   CREATE - Tambah Data
============================= */
app.post("/api/data", upload.single("gambar"), (req, res) => {
  const { nama, tinggi, tanggal } = req.body;
  const gambar = req.file ? req.file.filename : null;

  if (!nama || !tinggi || !tanggal) {
    return res.status(400).json({ error: "Lengkapi semua data!" });
  }

  const sql =
    "INSERT INTO Data (nama, tinggi, tanggal, gambar) VALUES (?, ?, ?, ?)";
  db.query(sql, [nama, tinggi, tanggal, gambar], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Data berhasil disimpan!", id: result.insertId });
  });
});

/* =============================
   READ - Ambil Semua Data
============================= */
app.get("/api/data", (req, res) => {
  const sql = "SELECT * FROM Data ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

/* =============================
   UPDATE - Ubah Data by ID
============================= */
app.put("/api/data/:id", upload.single("gambar"), (req, res) => {
  const { id } = req.params;
  const { nama, tinggi, tanggal } = req.body;
  const gambar = req.file ? req.file.filename : null;

  // Query dinamis -> jika gambar baru diupload, update juga kolom gambar
  let sql, values;
  if (gambar) {
    sql =
      "UPDATE Data SET nama = ?, tinggi = ?, tanggal = ?, gambar = ? WHERE id = ?";
    values = [nama, tinggi, tanggal, gambar, id];
  } else {
    sql = "UPDATE Data SET nama = ?, tinggi = ?, tanggal = ? WHERE id = ?";
    values = [nama, tinggi, tanggal, id];
  }

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Data berhasil diperbarui!" });
  });
});

/* =============================
   DELETE - Hapus Data by ID
============================= */
app.delete("/api/data/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM Data WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Data tidak ditemukan!" });
    }

    res.json({ message: "Data berhasil dihapus!" });
  });
});

/* =============================
   DEFAULT ROUTE -> Home
============================= */

app.get("/", (req, res) => {
  res.sendFile(path.resolve("./public/home.html"));
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
