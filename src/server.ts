import express from "express";
import studentRoutes from "./routes/student.routes";
import connectDB from "./config/db";
const app = express();

app.use(express.json());

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Bienvenue dans Student API 🚀");
});

// هنا كنربطو جميع Routes ديال الطلبة
app.use("/students", studentRoutes);
connectDB();
app.listen(PORT, () => {
  console.log(`Server démarré sur http://localhost:${PORT}`);
});
