'use client';

import React from "react";
import {Upload} from "lucide-react"

const FileUploadComponent: React.FC = () => {
  const handleFileUploadClick = () => {
    const el= document.createElement("input");
    el.type="file";
    el.accept=".pdf";
    el.onchange=()=>{
      if(el.files?.length){
        console.log(el.files[0]);
      }
    }
    el.click();
  }
  return (
    <div className="bg-slate-900 text-white shadow-2xl flex justify-center p-4 rounded-lg border-2 border-white">
      <div onClick={handleFileUploadClick} className="flex flex-col items-center justify-center">
        <h3>Upload PDF File</h3>
        <Upload />
      </div>
    </div>
  );
};

export default FileUploadComponent;
