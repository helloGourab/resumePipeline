import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const SkillDistributionChart = ({ skills }) => {
  const categories = [
    { subject: "Backend", keywords: ["Python", "Java", "FastAPI", "Node"] },
    { subject: "Frontend", keywords: ["React", "JS", "HTML", "CSS"] },
    { subject: "Cloud", keywords: ["AWS", "GCP", "Docker", "Git"] },
    { subject: "Database", keywords: ["Mongo", "SQL", "Redis"] },
    { subject: "AI/ML", keywords: ["LLM", "Gen", "LangChain", "Torch"] },
  ];

  const data = categories.map((cat) => ({
    subject: cat.subject,
    value: skills.filter((s) =>
      cat.keywords.some((k) => s.toLowerCase().includes(k.toLowerCase()))
    ).length,
    fullMark: cat.keywords.length,
  }));

  return (
    <>
      <p className="text-xs text-gray-400 mb-2">
        Skill presence by domain (count-based)
      </p>
      <div className="h-72">
        <ResponsiveContainer>
          <RadarChart data={data}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" />
            <Tooltip />
            <Radar
              dataKey="value"
              stroke="#6366f1"
              fill="#6366f1"
              fillOpacity={0.5}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default SkillDistributionChart;
