'use client';


import React, { useState } from "react";
import { Upload } from "lucide-react";


const FileUploadComponent: React.FC = () => {
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "uploaded">("idle");

  const handleFileUploadClick = () => {
    const el = document.createElement("input");
    el.type = "file";
    el.accept = ".pdf";
    el.onchange = async () => {
      if (el.files?.length) {
        setUploadStatus("uploading");
        const file = el.files[0];
        const formData = new FormData();
        formData.append("pdf", file);
        const response = await fetch("http://localhost:8000/upload/pdf", {
          method: "POST",
          body: formData,
        });
        if (response.ok) {
          const data = await response.json();
          setUploadStatus("uploaded");
          console.log(data);
        } else {
          setUploadStatus("idle");
          alert("File upload failed");
        }
      }
    };
    el.click();
  };

  return (
    <div className="w-full max-w-xs bg-gradient-to-br from-slate-800 to-slate-900 shadow-xl rounded-2xl border border-slate-700 p-8 flex flex-col items-center transition hover:scale-105 hover:shadow-2xl cursor-pointer group" onClick={handleFileUploadClick}>
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="bg-slate-700 group-hover:bg-slate-600 rounded-full p-4 mb-2 transition">
          <Upload className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-semibold mb-1">Upload PDF</h3>
        <p className="text-slate-400 text-sm text-center mb-2">Click to select a PDF file from your device</p>
        {uploadStatus === "uploading" && (
          <span className="text-blue-400 font-medium mt-2">Uploading...</span>
        )}
        {uploadStatus === "uploaded" && (
          <span className="text-green-400 font-medium mt-2">Uploaded!</span>
        )}
      </div>
    </div>
  );
};

export default FileUploadComponent;
