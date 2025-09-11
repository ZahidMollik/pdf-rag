import { Worker } from 'bullmq';
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { CharacterTextSplitter } from "@langchain/textsplitters";
import dotenv from 'dotenv';
import { initVectorStore } from './vector-store';

// Load environment variables
dotenv.config();

const worker = new Worker('file-upload-queue', async (job) => {
  try {
    console.log('Processing job:', job.data);
    const data = JSON.parse(job.data);

    // Load PDF document
    const loader = new PDFLoader(data.filePath);
    const docs = await loader.load();
    console.log(`Loaded ${docs.length} document(s) from PDF`);

    // Split documents into chunks
    const textSplitter = new CharacterTextSplitter({ chunkSize: 1000, chunkOverlap: 100 });
    const splitDocs = await textSplitter.splitDocuments(docs);
    console.log(`Split into ${splitDocs.length} chunks`);

    // Initialize vector store and store the documents
    const vectorStore = await initVectorStore();
    await vectorStore.addDocuments(splitDocs);
    console.log(`Successfully stored ${splitDocs.length} chunks in vector store`);

    return { success: true, chunksStored: splitDocs.length };
  } catch (error) {
    console.error('Error processing file:', error);
    throw error;
  }
}, {
  concurrency: 10, 
  connection: {
    host: 'localhost',
    port: 6379
  }
});

// Event listeners for the worker
worker.on('completed', (job) => {
  console.log(`Job ${job.id} completed successfully`);
});

worker.on('failed', (job, err) => {
  console.error(`Job ${job?.id} failed:`, err);
});

worker.on('error', (err) => {
  console.error('Worker error:', err);
});

console.log('Worker started successfully. Waiting for jobs...');