import React from "react";
import FileUploader from "../components/FileUploader";
import Navbar from "../components/Navbar";

const UploadPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="grow flex flex-col items-center justify-center p-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Upload Resume
          </h1>
          <p className="text-gray-600">Upload your PDF</p>
        </div>

        <FileUploader />
      </div>
    </div>
  );
};

export default UploadPage;
