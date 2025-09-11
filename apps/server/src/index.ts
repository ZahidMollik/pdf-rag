import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import upload from "./multer";
import { Queue } from "bullmq";
import { initVectorStore } from "./vector-store";
import chatModel from "./chat-model";

const queue = new Queue("file-upload-queue", {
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

app.post("/chat", async (req: express.Request, res: express.Response) => {
  const { question } = req.body;
  if (!question) {
    return res.status(400).send("Question is required.");
  }
  const vectorStore = await initVectorStore();
  try {
    const response = await vectorStore.similaritySearch(question, 2);
    const answer = await chatModel.invoke([
      {
        role: "system",
        content: `You are a helpful assistant. Use the following context to answer the question.\n\nContext:\n${JSON.stringify(response)}`
      },
      {
        role: "user",
        content: question
      }
    ]);
    return res.status(200).json({ answer: answer.content });
  } catch (error) {
    console.error("Error during chat:", error);
    return res.status(500).send("Internal Server Error");
  }
});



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
