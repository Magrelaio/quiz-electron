import { app, BrowserWindow, ipcMain } from "electron";
import Database from "better-sqlite3";
import path from "path";

let db;

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      preload: path.join(app.getAppPath(), "preload.js"),
    },
  });

  win.loadURL("http://localhost:5173");
}

app.whenReady().then(() => {
  const dbPath = path.join(app.getPath("userData"), "quiz.db");
  db = new Database(dbPath);

  db.prepare(`
    CREATE TABLE IF NOT EXISTS scores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      cpf INTEGER NOT NULL,
      correct INTEGER NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  createWindow();
});

ipcMain.handle("save-score", (event, data) => {
  const stmt = db.prepare(
    "INSERT INTO scores (name, cpf, correct) VALUES (?, ?, ?)"
  );
  stmt.run(data.name, data.cpf, data.correct);
  return { ok: true };
});

ipcMain.handle("get-scores", () => {
  const stmt = db.prepare("SELECT * FROM scores ORDER BY id DESC");
  return stmt.all();
});