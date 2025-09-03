const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",     // sesuaikan
  password: "Sayaganteng2_",     // isi password MySQL kamu
  database: "webservice_db"
});

db.connect((err) => {
  if (err) {
    console.error("Koneksi ke MySQL gagal:", err);
    throw err;
  }
  console.log("MySQL Connected...");
});

module.exports = db;
