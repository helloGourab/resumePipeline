import React from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import CandidateDetails from "../components/dash/CandidateDetails"; // Import the new component

function CandidateDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const candidate = location.state?.candidate;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {" "}
      {/* Soft slate background */}
      <Navbar />
      <div className="p-6 lg:p-12 max-w-7xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="group mb-8 flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-medium"
        >
          <span className="group-hover:-translate-x-1 transition-transform">
            ←
          </span>{" "}
          Back to Dashboard
        </button>

        {candidate ? (
          <CandidateDetails data={candidate} />
        ) : (
          <div className="text-center py-20">
            <p className="text-red-500 font-bold text-xl">Session Expired</p>
            <p className="text-gray-500 mt-2">
              Please go back and select a candidate again.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CandidateDetailsPage;
