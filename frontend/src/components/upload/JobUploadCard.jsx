import { useState } from "react";
import api from "../../services/api";
import { useJob } from "../../context/JobContext";

export default function JobUploadCard() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const { setJobFile, setJobAnalysis } = useJob();

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a Job Description.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      // IMPORTANT: baseURL api.js me already hai
      const response = await api.post("/upload-job", formData);

      console.log("JD Response:", response.data);

      setJobFile(file);
      setJobAnalysis(response.data);

      alert("Job Description analyzed successfully!");

    } catch (err) {
      console.error("Upload Error:", err);

      if (err.response) {
        console.log("Backend Error:", err.response.data);
      }

      alert("Upload Failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 shadow-sm p-6 rounded-2xl">

      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Upload Job Description
      </h2>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setFile(e.target.files[0])}
        className="w-full border border-slate-300 rounded-lg p-2"
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition"
      >
        {loading ? "Analyzing..." : "Analyze JD"}
      </button>

    </div>
  );
}