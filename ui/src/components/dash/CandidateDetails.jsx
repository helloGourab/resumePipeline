// components/dash/CandidateDetails.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Github,
  CheckCircle,
  XCircle,
  Award,
  Heart,
} from "lucide-react";
import { formatUrl } from "../../utils/urlHelper";

// Sub-components
import SkillDistributionChart from "./SkillDistributionChart";
import ActionButton from "./ActionButton";
import { InfoCard } from "./InfoCard";
import { SkillsSection } from "./SkillsSection";
import { TimelineSection } from "./TimelineSection";
import { CertificationsSection } from "./CertificationsSection";
import { ExperienceTimeline } from "./ExperienceTimeline";
import { AIRecommendation } from "./AIRecommendation";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const CandidateDetails = ({ data }) => {
  const details = data.extracted_data;
  const navigate = useNavigate();
  const [loadingAction, setLoadingAction] = useState(null);

  const handleDecision = (decision) => {
    setLoadingAction(decision);
    axios
      .post(`http://localhost:8000/resumes/${data.id}/${decision}`)
      .then(() => navigate("/dashboard"))
      .catch((err) => alert("Decision error: " + err.message))
      .finally(() => setLoadingAction(null));
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20"
    >
      {/* LEFT SIDEBAR */}
      <div className="lg:col-span-4 space-y-6">
        <InfoCard className="text-center">
          <div className="w-24 h-24 bg-indigo-50 rounded-[2rem] mx-auto flex items-center justify-center text-indigo-600 text-3xl font-black border border-indigo-100 mb-4 shadow-inner">
            {details.full_name.charAt(0)}
          </div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            {details.full_name}
          </h1>
          <p className="text-indigo-600 font-bold text-[10px] uppercase tracking-[0.2em] mt-2 mb-6">
            {details.recommended_roles[0]}
          </p>

          <div className="flex justify-center gap-3 mb-8">
            {details.social_urls.map((social, i) => (
              <a
                key={i}
                href={formatUrl(social.url)}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-gray-50 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all text-gray-500"
              >
                {social.platform.toLowerCase().includes("linkedin") ? (
                  <Linkedin size={20} />
                ) : social.platform.toLowerCase().includes("github") ? (
                  <Github size={20} />
                ) : (
                  <Globe size={20} />
                )}
              </a>
            ))}
          </div>

          {data.application_status === "pending" && (
            <div className="flex flex-col gap-3 pt-6 border-t border-gray-50">
              <ActionButton
                text="Accept Candidate"
                variant="accept"
                icon={CheckCircle}
                isLoading={loadingAction === "accept"}
                onClick={() => handleDecision("accept")}
              />
              <ActionButton
                text="Reject Application"
                variant="reject"
                icon={XCircle}
                isLoading={loadingAction === "reject"}
                onClick={() => handleDecision("reject")}
              />
            </div>
          )}
        </InfoCard>

        <InfoCard title="Contact Info">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-gray-600">
              <Mail size={18} className="text-indigo-500" />
              <span className="text-sm font-medium truncate">
                {details.email}
              </span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Phone size={18} className="text-indigo-500" />
              <span className="text-sm font-medium">{details.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <MapPin size={18} className="text-indigo-500" />
              <span className="text-sm font-medium">{details.location}</span>
            </div>
          </div>
        </InfoCard>

        <InfoCard title="Skill Radar">
          <SkillDistributionChart skills={details.skills} />
        </InfoCard>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="lg:col-span-8 space-y-6">
        <AIRecommendation
          justification={details.analysis_justification}
          roles={details.recommended_roles}
          score={details.overall_score}
        />

        <InfoCard title="Professional Overview">
          <p className="text-gray-600 leading-relaxed font-medium italic">
            "{details.summary}"
          </p>
        </InfoCard>

        <InfoCard title="Employment History">
          <ExperienceTimeline experiences={details.experience} />
        </InfoCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InfoCard title="Projects">
            <TimelineSection type="project" items={details.projects} />
          </InfoCard>
          <InfoCard title="Education">
            <TimelineSection type="education" items={details.education} />
          </InfoCard>
        </div>

        <InfoCard title="Certifications">
          <CertificationsSection certifications={details.certifications} />
        </InfoCard>

        <InfoCard title="Technical & Core Skills">
          <SkillsSection skills={details.skills} />
        </InfoCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {details.interests?.length > 0 && (
            <InfoCard title="Interests">
              <div className="flex flex-wrap gap-2">
                {details.interests.map((int, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50/50 text-indigo-600 rounded-xl text-[10px] font-black uppercase border border-indigo-100"
                  >
                    <Heart size={10} className="fill-indigo-600" /> {int}
                  </span>
                ))}
              </div>
            </InfoCard>
          )}

          {details.additional_info &&
            Object.keys(details.additional_info).length > 0 && (
              <InfoCard title="Honors & Awards">
                {Object.entries(details.additional_info).map(
                  ([key, value], i) => (
                    <div
                      key={i}
                      className="flex gap-4 mb-4 last:mb-0 p-3 bg-amber-50/30 border border-amber-100 rounded-2xl"
                    >
                      <div className="mt-1 bg-white p-2 rounded-lg shadow-sm">
                        <Award size={18} className="text-amber-500" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">
                          {key}
                        </p>
                        <p className="text-sm text-gray-700 font-bold leading-tight mt-0.5">
                          {value}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </InfoCard>
            )}
        </div>
      </div>
    </motion.div>
  );
};

export default CandidateDetails;
