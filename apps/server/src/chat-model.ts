import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import dotenv from "dotenv";

dotenv.config();

const chatModel = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY!,
  temperature: 0,
  maxRetries: 3,
});

export default chatModel;
