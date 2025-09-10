import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import upload from "./multer";


dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors());



app.post("/upload/pdf", upload.single("pdf"), (req: express.Request, res: express.Response) => {
  if (!req.file) {
    return res.status(400).send("No file uploaded.");
  }
  return res.status(200).json("File uploaded successfully: " + req.file.path);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
