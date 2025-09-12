

import FileUploadComponent from "./components/file-upload";
import ChatInterface from "./components/chat-interface";


export default function Home() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-slate-900 to-slate-800 text-white flex flex-col">
      <header className="w-full py-8 px-4 flex flex-col items-center border-b border-slate-700 mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2">PDF RAG App</h1>
        <p className="text-slate-300 max-w-xl text-center">Upload your PDF files and interact with them using AI-powered retrieval-augmented generation.</p>
      </header>
      <section className="flex flex-1 w-full max-w-6xl mx-auto gap-8">
        <div className="w-1/3 flex items-start justify-center">
          <FileUploadComponent />
        </div>
        <div className="w-2/3 bg-slate-950/60 rounded-xl border border-slate-800 p-0 min-h-[400px] flex flex-col">
          <ChatInterface />
        </div>
      </section>
      <footer className="w-full py-4 text-center text-slate-500 text-sm border-t border-slate-800 mt-8">
        &copy; {new Date().getFullYear()} PDF RAG App. All rights reserved.
      </footer>
    </main>
  );
}
