// ui\src\components\ResumeCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { FileUser, ChevronRight } from "lucide-react";

const ResumeCard = ({ resume }) => {
  const navigate = useNavigate();
  const { id, full_name, extracted_data } = resume;

  return (
    <div
      onClick={() => navigate(`/dashboard/resume/${id}`, { state: { resume } })}
      className="group bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 cursor-pointer transition-all flex flex-col justify-between"
    >
      <div className="flex items-start justify-between">
        <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
          <FileUser className="text-blue-600" size={28} />
        </div>
        <ChevronRight
          size={18}
          className="text-gray-300 group-hover:text-blue-500 transition-colors"
        />
      </div>

      <div className="mt-4">
        <h3 className="font-bold text-gray-900 truncate">
          {full_name || "Unknown Candidate"}
        </h3>
        <p className="text-xs text-gray-500 mt-1">{extracted_data.email}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1">
        {extracted_data.recommended_roles?.slice(0, 2).map((role, i) => (
          <span
            key={i}
            className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
          >
            {role}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ResumeCard;
