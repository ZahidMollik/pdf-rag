import { QdrantVectorStore } from "@langchain/qdrant";
import { embeddings } from "./embedding";

async function initVectorStore() {
  const vectorStore = await QdrantVectorStore.fromExistingCollection(
    embeddings,
    { url: process.env.QDRANT_URL ?? '', collectionName: 'pdf_collection' }
  );
  return vectorStore;
}

export { initVectorStore };