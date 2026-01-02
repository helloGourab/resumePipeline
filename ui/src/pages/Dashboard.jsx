import React, { useEffect, useState } from "react";
import axios from "axios";
import CandidateCard from "../components/CandidateCard";
import { Loader2, Users } from "lucide-react";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCandidates = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "http://localhost:8000/resumes?limit=50&skip=0"
      );
      setCandidates(res.data.data);
    } catch (error) {
      console.error("Failed to load candidates:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 md:p-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
              <Users className="text-blue-600" />
              Talent Pipeline
            </h1>
            <p className="text-gray-500 mt-1">
              {candidates.length === 0
                ? "No candidate profiles available."
                : `Reviewing ${candidates.length} candidate profiles.`}
            </p>
          </div>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 size={40} className="text-blue-600 animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Loading records...</p>
          </div>
        ) : candidates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {candidates.map((person) => (
              <CandidateCard key={person.id} candidate={person} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 p-20 text-center shadow-sm">
            <p className="text-gray-400 text-lg">
              The pipeline is currently empty.
            </p>
            <p className="text-sm text-gray-400 mt-1">
              New profiles will appear here once processing is complete.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
