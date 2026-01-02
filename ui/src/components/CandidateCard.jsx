import React from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, MapPin, Briefcase, ChevronRight } from "lucide-react";

const CandidateCard = ({ candidate }) => {
  const navigate = useNavigate();
  const data = candidate.extracted_data;

  return (
    <div
      onClick={() =>
        navigate(`/dashboard/candidate/${candidate.id}`, {
          state: { candidate },
        })
      }
      className="group p-6 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all cursor-pointer"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="bg-blue-50 p-3 rounded-full text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <User size={24} />
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Score Matching
          </span>
          <span className="text-sm font-bold text-green-600">Ready</span>
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-900 truncate">
        {candidate.full_name || "Unknown Candidate"}
      </h3>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Mail size={16} className="shrink-0" />
          <span className="truncate">{data?.email || "N/A"}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin size={16} className="shrink-0" />
          <span className="truncate">
            {data?.location || "Remote / Not Listed"}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
          <Briefcase size={16} className="shrink-0 text-blue-500" />
          <span className="truncate">
            {data?.recommended_roles?.[0] || "General Candidate"}
          </span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
        <div className="flex gap-1">
          {data?.skills?.slice(0, 3).map((skill, i) => (
            <span
              key={i}
              className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded"
            >
              {skill}
            </span>
          ))}
        </div>
        <ChevronRight
          size={18}
          className="text-gray-300 group-hover:text-blue-600 transition-transform group-hover:translate-x-1"
        />
      </div>
    </div>
  );
};

export default CandidateCard;
