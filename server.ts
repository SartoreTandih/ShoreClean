import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // Mock database for the demo
  let users = [
    { 
      id: 1, 
      name: "Lucas Surf", 
      funName: "Tubarão Limpador",
      tokens: 1250, 
      weight: 45, 
      rank: 1, 
      email: "lucas@example.com", 
      cpf: "123.456.789-00", 
      password: "password123",
      avatar: { base: 'blue', eyes: 'cool', mouth: 'smile', accessory: 'surfboard' }
    },
    { 
      id: 2, 
      name: "Bia Mar", 
      funName: "Sereia Eco",
      tokens: 980, 
      weight: 32, 
      rank: 2, 
      email: "bia@example.com", 
      cpf: "987.654.321-00", 
      password: "password123",
      avatar: { base: 'pink', eyes: 'cute', mouth: 'happy', accessory: 'shell' }
    },
    { 
      id: 3, 
      name: "Tandara", 
      funName: "Guardiã das Ondas",
      tokens: 0, 
      weight: 0, 
      rank: 3, 
      email: "tandarasartore@gmail.com", 
      cpf: "111.222.333-44", 
      password: "password123",
      avatar: { base: 'cyan', eyes: 'normal', mouth: 'smile', accessory: 'none' }
    },
  ];

  let sessions = [];

  // API Routes
  app.post("/api/user/update", (req, res) => {
    const { userId, funName, avatar } = req.body;
    const user = users.find(u => u.id === userId);
    if (user) {
      user.funName = funName;
      user.avatar = avatar;
      res.json({ success: true, user });
    } else {
      res.status(404).json({ success: false, message: "Usuário não encontrado" });
    }
  });

  app.post("/api/login", (req, res) => {
    const { cpf, password } = req.body;
    const user = users.find(u => u.cpf === cpf && u.password === password);
    if (user) {
      res.json({ success: true, user });
    } else {
      res.status(401).json({ success: false, message: "CPF ou senha inválidos" });
    }
  });

  app.post("/api/register", (req, res) => {
    const { name, email, cpf, password } = req.body;
    if (users.find(u => u.cpf === cpf || u.email === email)) {
      return res.status(400).json({ success: false, message: "Usuário já existe" });
    }
    const newUser = {
      id: users.length + 1,
      name,
      email,
      cpf,
      password,
      tokens: 0,
      weight: 0,
      rank: users.length + 1,
      funName: name,
      avatar: { base: 'cyan', eyes: 'normal', mouth: 'smile', accessory: 'none' }
    };
    users.push(newUser);
    res.json({ success: true, user: newUser });
  });

  app.get("/api/user/:id", (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    res.json(user);
  });

  app.get("/api/ranking", (req, res) => {
    res.json(users.sort((a, b) => b.tokens - a.tokens));
  });

  app.post("/api/session/complete", (req, res) => {
    const { weight, tokens } = req.body;
    const user = users.find(u => u.email === "tandarasartore@gmail.com");
    if (user) {
      user.tokens += tokens;
      user.weight += weight;
    }
    res.json({ success: true, newBalance: user?.tokens });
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
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
