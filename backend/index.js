import express from "express";
import cors from "cors";
import pkg from "pg";

const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

// PostgreSQL bağlantı ayarları
const pool = new Pool({
  user: "postgres", // kendi kullanıcı adınızı yazın
  host: "localhost",
  database: "oyun_db", // kendi veritabanı adınızı yazın
  password: "postgres", // kendi şifrenizi yazın
  port: 5432,
});

// Login endpoint
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const result = await pool.query(
      "SELECT * FROM users WHERE username = $1 AND password = $2",
      [username, password]
    );
    if (result.rows.length > 0) {
      res.json({ success: true, user: result.rows[0].username });
    } else {
      res.status(401).json({ success: false, message: "Geçersiz giriş" });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: "Sunucu hatası" });
  }
});

app.listen(3001, () => {
  console.log("Backend API çalışıyor: http://localhost:3001");
});
