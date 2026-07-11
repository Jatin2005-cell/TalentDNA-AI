import { useState } from "react";
import api from "../../services/api";
import { useJob } from "../../context/JobContext";

export default function DatasetUploadCard() {

  const [csvFile, setCsvFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const {
    jobAnalysis,
    setRankedCandidates,
    setTotalCandidates,
  } = useJob();

  const handleUpload = async () => {

    if (!jobAnalysis) {
      alert("Please analyze Job Description first.");
      return;
    }

    if (!csvFile) {
      alert("Please select Candidate CSV.");
      return;
    }

    const formData = new FormData();

    formData.append("csv_file", csvFile);
    formData.append("job_data", JSON.stringify(jobAnalysis));

    try {

      setLoading(true);

      const response = await api.post(
        "/rank-candidates",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const data = response.data;

      console.log(data);

      setRankedCandidates(data.top_candidates);
      setTotalCandidates(data.total_candidates);

      alert("Candidates Ranked Successfully!");

    } catch (err) {

      console.error(err);

      if (err.response) {
        console.log(err.response.data);
      }

      alert("Ranking Failed.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="bg-white border border-slate-200 shadow-sm p-6 rounded-xl">

      <h2 className="text-xl font-bold mb-4">
        Upload Candidate Dataset
      </h2>

      <input border="1" bordercolor="black"
        type="file"
        accept=".csv"
        onChange={(e) => setCsvFile(e.target.files[0])}
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white w-full py-3 rounded-xl transition"
      >
        {loading ? "Ranking..." : "Rank Candidates"}
      </button>

    </div>

  );

}