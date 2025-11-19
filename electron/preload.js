import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("api", {
  saveScore: (name, correct) =>
    ipcRenderer.invoke("save-score", { name, correct }),

  getScores: () => ipcRenderer.invoke("get-scores"),
});
