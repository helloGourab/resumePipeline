// components/FileUploader.jsx
import React, { useState } from "react";
import axios from "axios";
import {
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

const MAX_SIZE = 10 * 1024 * 1024; // 10MB

const FileUploader = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" }); // type: success | error

  const onFileChange = (e) => {
    const selected = e.target.files[0];
    setStatus({ type: "", message: "" }); // Clear previous status

    if (!selected) return;

    if (selected.type !== "application/pdf") {
      setStatus({ type: "error", message: "Only PDF files allowed" });
      return;
    }
    if (selected.size > MAX_SIZE) {
      setStatus({ type: "error", message: "File size must be under 10MB" });
      return;
    }
    setFile(selected);
  };

  const uploadFile = async () => {
    if (!file) {
      setStatus({ type: "error", message: "Please select a file first" });
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      await axios.post("http://localhost:8000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setStatus({
        type: "success",
        message: "Resume uploaded successfully! Our AI is processing it now.",
      });
      setFile(null);
    } catch (err) {
      const errorMsg =
        err.response?.data?.detail || "Upload failed. Please try again.";
      setStatus({ type: "error", message: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Upload Resume</h2>

      {/* Upload Area */}
      {status.type !== "success" ? (
        <>
          <div
            className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all ${
              file
                ? "border-indigo-400 bg-indigo-50"
                : "border-gray-300 hover:border-indigo-400 hover:bg-gray-50"
            }`}
            onClick={() =>
              !loading && document.getElementById("fileInput").click()
            }
          >
            <input
              id="fileInput"
              type="file"
              hidden
              onChange={onFileChange}
              accept=".pdf"
            />

            {file ? (
              <>
                <FileText size={48} className="text-indigo-500 mb-3" />
                <p className="text-sm font-semibold text-gray-700 truncate max-w-[200px]">
                  {file.name}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </>
            ) : (
              <>
                <Upload size={48} className="text-gray-400 mb-3" />
                <p className="text-sm text-gray-600 font-bold">
                  Click to select PDF
                </p>
                <p className="text-xs text-gray-400 mt-2 font-medium">
                  Max size: 10MB
                </p>
              </>
            )}
          </div>

          {/* Action Button */}
          <button
            onClick={uploadFile}
            disabled={loading || !file}
            className={`w-full mt-6 py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${
              loading || !file
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-100"
            }`}
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Uploading...
              </>
            ) : (
              "Submit Application"
            )}
          </button>
        </>
      ) : (
        /* Success State */
        <div className="py-10 text-center animate-in fade-in zoom-in duration-300">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">Success!</h3>
          <p className="text-gray-500 text-sm mt-2 px-4">{status.message}</p>
          <button
            onClick={() => setStatus({ type: "", message: "" })}
            className="mt-6 text-indigo-600 font-bold text-sm hover:underline"
          >
            Upload another resume
          </button>
        </div>
      )}

      {/* Inline Error Message */}
      {status.type === "error" && (
        <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg flex items-center gap-2 text-red-600 text-sm font-medium animate-in slide-in-from-top-2">
          <AlertCircle size={18} className="shrink-0" />
          {status.message}
        </div>
      )}
    </div>
  );
};

export default FileUploader;
