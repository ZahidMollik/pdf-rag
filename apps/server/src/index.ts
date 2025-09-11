import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import upload from "./multer";
import {Queue} from "bullmq";

const queue=new Queue("file-upload-queue",{
  connection: {
    host: 'localhost',
    port: 6379
  }
});


dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors());



app.post("/upload/pdf", upload.single("pdf"), async (req: express.Request, res: express.Response) => {
  if (!req.file) {
    return res.status(400).send("No file uploaded.");
  }
  await queue.add("process-file", JSON.stringify(
    {
      fileName: req.file.originalname,
      destination: req.file.destination,
      filePath: req.file.path
    }
  ));
  return res.status(200).json("File uploaded successfully: " + req.file.path);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
