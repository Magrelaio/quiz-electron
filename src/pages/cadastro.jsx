import { useState } from "react";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";

export default function Cadastro() {
  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email) {
      alert("Preencha tudo!");
      return;
    }

    // Enviar pro Electron (se quiser salvar no banco)
    // await window.api.saveUser(form);

    console.log("Cadastro enviado:", form);
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f0f2f5",
        padding: 2,
      }}
    >
      <Paper elevation={4} sx={{ padding: 4, width: 350, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={600} mb={3} textAlign="center">
          Cadastro Inicial
        </Typography>

        <TextField
          label="Seu nome"
          variant="outlined"
          fullWidth
          name="name"
          value={form.name}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <TextField
          label="Seu e-mail"
          variant="outlined"
          fullWidth
          name="email"
          value={form.email}
          onChange={handleChange}
          sx={{ mb: 3 }}
        />

        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={handleSubmit}
        >
          Começar
        </Button>
      </Paper>
    </Box>
  );
}
