import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";

// MySQL Connection Pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || '47.109.105.83',
  user: process.env.DB_USER || 'nexus',
  password: process.env.DB_PASSWORD || '123123',
  database: process.env.DB_NAME || 'nexus',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const JWT_SECRET = process.env.JWT_SECRET || "nexus-super-secret-key";

// Initialize Database Tables (MySQL Syntax)
async function initDb() {
  const connection = await pool.getConnection();
  try {
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(50) PRIMARY KEY,
        email VARCHAR(255) UNIQUE,
        password VARCHAR(255),
        displayName VARCHAR(255),
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS knowledge_files (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255),
        type VARCHAR(100),
        status VARCHAR(50),
        chunkCount INT,
        userId VARCHAR(50),
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        INDEX(userId)
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS resumes (
        id VARCHAR(50) PRIMARY KEY,
        content TEXT,
        analysis JSON,
        status VARCHAR(50),
        userId VARCHAR(50),
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        INDEX(userId)
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS job_descriptions (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(255),
        content TEXT,
        matchScore DOUBLE,
        matchReport TEXT,
        userId VARCHAR(50),
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        INDEX(userId)
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS interviews (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(255),
        questions JSON,
        answers JSON,
        report TEXT,
        status VARCHAR(50),
        userId VARCHAR(50),
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        INDEX(userId)
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS questions (
        id VARCHAR(50) PRIMARY KEY,
        title TEXT,
        category VARCHAR(100),
        difficulty VARCHAR(50),
        tags JSON,
        userId VARCHAR(50),
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("MySQL tables initialized successfully.");

    // Seed Preset User
    const [presetUsers]: any = await connection.execute("SELECT * FROM users WHERE email = ?", ['1328367469@qq.com']);
    if (presetUsers.length === 0) {
      const hashedPassword = await bcrypt.hash('123123', 10);
      await connection.execute(
        "INSERT INTO users (id, email, password, displayName) VALUES (?, ?, ?, ?)",
        ['user-preset', '1328367469@qq.com', hashedPassword, 'Nexus User']
      );
      console.log("Preset user seeded.");
    }

    // Seed Questions if empty
    const [qCount]: any = await connection.execute("SELECT COUNT(*) as count FROM questions");
    if (qCount[0].count === 0) {
      const questions = [
        ['q-1', 'React Fiber 架构解决了什么核心问题？', 'Frontend', 'Hard', JSON.stringify(['Framework', 'React'])],
        ['q-2', '微前端架构中沙箱机制如何实现？', 'Architecture', 'Medium', JSON.stringify(['Architecture', 'Security'])],
        ['q-3', '详细描述 HTTP/3 对队头阻塞的优化', 'Network', 'Hard', JSON.stringify(['Network', 'Browser'])]
      ];
      for (const q of questions) {
        await connection.execute(
          "INSERT INTO questions (id, title, category, difficulty, tags, userId) VALUES (?, ?, ?, ?, ?, ?)",
          [...q, 'user-preset']
        );
      }
      console.log("Sample questions seeded.");
    }
  } catch (err) {
    console.error("Database initialization failed:", err);
  } finally {
    connection.release();
  }
}

async function startServer() {
  await initDb();
  
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Auth Middleware
  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: "Unauthorized" });

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.status(403).json({ error: "Forbidden" });
      req.user = user;
      next();
    });
  };

  // Auth Routes
  app.post("/api/auth/signup", async (req, res) => {
    const { email, password, displayName } = req.body;
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const id = Math.random().toString(36).substr(2, 9);
      await pool.execute(
        "INSERT INTO users (id, email, password, displayName) VALUES (?, ?, ?, ?)",
        [id, email, hashedPassword, displayName]
      );
      const token = jwt.sign({ id, email, displayName }, JWT_SECRET);
      res.json({ token, user: { id, email, displayName } });
    } catch (err: any) {
      if (err.message.includes("Duplicate entry")) {
        res.status(400).json({ error: "Email already exists" });
      } else {
        res.status(500).json({ error: err.message });
      }
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const [rows]: any = await pool.execute("SELECT * FROM users WHERE email = ?", [email]);
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user.id, email: user.email, displayName: user.displayName }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email: user.email, displayName: user.displayName } });
  });

  app.get("/api/auth/me", authenticateToken, (req: any, res) => {
    res.json(req.user);
  });

  // Dashboard Stats
  app.get("/api/stats", authenticateToken, async (req: any, res) => {
    try {
      const [users]: any = await pool.execute("SELECT COUNT(*) as count FROM users");
      const [resumes]: any = await pool.execute("SELECT COUNT(*) as count FROM resumes");
      const [jds]: any = await pool.execute("SELECT COUNT(*) as count FROM job_descriptions");
      const [questions]: any = await pool.execute("SELECT COUNT(*) as count FROM questions");
      
      res.json({
        totalUsers: users[0].count,
        totalResumes: resumes[0].count,
        totalJDs: jds[0].count,
        totalQuestions: questions[0].count
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Question Bank Routes
  app.get("/api/questions", authenticateToken, async (req: any, res) => {
    const [rows] = await pool.execute("SELECT * FROM questions ORDER BY createdAt DESC");
    res.json(rows);
  });

  app.post("/api/questions", authenticateToken, async (req: any, res) => {
    const { title, category, difficulty, tags } = req.body;
    const id = Math.random().toString(36).substr(2, 9);
    await pool.execute(
      "INSERT INTO questions (id, title, category, difficulty, tags, userId) VALUES (?, ?, ?, ?, ?, ?)",
      [id, title, category, difficulty, JSON.stringify(tags), req.user.id]
    );
    const [rows]: any = await pool.execute("SELECT * FROM questions WHERE id = ?", [id]);
    res.json(rows[0]);
  });

  // Knowledge Base Routes
  app.get("/api/knowledge", authenticateToken, async (req: any, res) => {
    const [rows] = await pool.execute(
      "SELECT * FROM knowledge_files WHERE userId = ? ORDER BY createdAt DESC",
      [req.user.id]
    );
    res.json(rows);
  });

  app.post("/api/knowledge", authenticateToken, async (req: any, res) => {
    const { name, type } = req.body;
    const id = Math.random().toString(36).substr(2, 9);
    await pool.execute(
      "INSERT INTO knowledge_files (id, name, type, status, chunkCount, userId) VALUES (?, ?, ?, ?, ?, ?)",
      [id, name, type, 'indexed', 0, req.user.id]
    );
    const [rows]: any = await pool.execute("SELECT * FROM knowledge_files WHERE id = ?", [id]);
    res.json(rows[0]);
  });

  app.delete("/api/knowledge/:id", authenticateToken, async (req: any, res) => {
    await pool.execute("DELETE FROM knowledge_files WHERE id = ? AND userId = ?", [req.params.id, req.user.id]);
    res.json({ success: true });
  });

  // Resumes
  app.get("/api/resumes", authenticateToken, async (req: any, res) => {
    const [rows] = await pool.execute(
      "SELECT * FROM resumes WHERE userId = ? ORDER BY createdAt DESC",
      [req.user.id]
    );
    res.json(rows);
  });

  app.post("/api/resumes", authenticateToken, async (req: any, res) => {
    const { content, analysis } = req.body;
    const id = Math.random().toString(36).substr(2, 9);
    await pool.execute(
      "INSERT INTO resumes (id, content, analysis, status, userId) VALUES (?, ?, ?, ?, ?)",
      [id, content, JSON.stringify(analysis), 'processed', req.user.id]
    );
    const [rows]: any = await pool.execute("SELECT * FROM resumes WHERE id = ?", [id]);
    res.json(rows[0]);
  });

  // JD Matcher
  app.get("/api/jds", authenticateToken, async (req: any, res) => {
    const [rows] = await pool.execute(
      "SELECT * FROM job_descriptions WHERE userId = ? ORDER BY createdAt DESC",
      [req.user.id]
    );
    res.json(rows);
  });

  app.post("/api/jds", authenticateToken, async (req: any, res) => {
    const { title, content, matchScore, matchReport } = req.body;
    const id = Math.random().toString(36).substr(2, 9);
    await pool.execute(
      "INSERT INTO job_descriptions (id, title, content, matchScore, matchReport, userId) VALUES (?, ?, ?, ?, ?, ?)",
      [id, title, content, matchScore, matchReport, req.user.id]
    );
    const [rows]: any = await pool.execute("SELECT * FROM job_descriptions WHERE id = ?", [id]);
    res.json(rows[0]);
  });

  // Interviews
  app.get("/api/interviews", authenticateToken, async (req: any, res) => {
    const [rows] = await pool.execute(
      "SELECT * FROM interviews WHERE userId = ? ORDER BY createdAt DESC",
      [req.user.id]
    );
    res.json(rows);
  });

  app.post("/api/interviews", authenticateToken, async (req: any, res) => {
    const { title, questions, status } = req.body;
    const id = Math.random().toString(36).substr(2, 9);
    await pool.execute(
      "INSERT INTO interviews (id, title, questions, status, userId) VALUES (?, ?, ?, ?, ?)",
      [id, title, JSON.stringify(questions), status, req.user.id]
    );
    const [rows]: any = await pool.execute("SELECT * FROM interviews WHERE id = ?", [id]);
    res.json(rows[0]);
  });

  // Update Profile
  app.put("/api/auth/profile", authenticateToken, async (req: any, res) => {
    const { displayName } = req.body;
    await pool.execute("UPDATE users SET displayName = ? WHERE id = ?", [displayName, req.user.id]);
    const [rows]: any = await pool.execute("SELECT id, email, displayName FROM users WHERE id = ?", [req.user.id]);
    res.json(rows[0]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: any, res: any) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
