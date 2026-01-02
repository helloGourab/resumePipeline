# schemas\resume.py
from typing import List, Optional, Dict
from pydantic import BaseModel, Field, field_validator


class SocialProfile(BaseModel):
    platform: str = Field(description="e.g., LinkedIn, GitHub, Portfolio")
    url: str = Field(description="The full URL link")


class Experience(BaseModel):
    company: str = Field(description="Name of the company or organization")
    role: str = Field(description="Job title")
    duration: str = Field(
        description="Dates or length of time (e.g., Jan 2020 - Present)"
    )
    description: List[str] = Field(
        description="Bullet points of achievements and duties"
    )


class Project(BaseModel):
    title: str = Field(description="Name of the project")
    description: str = Field(description="Brief overview of what was built and why")
    technologies: List[str] = Field(description="Stack used (e.g., React, Python, AWS)")
    link: Optional[str] = Field(description="URL to the repo or live demo")


class Education(BaseModel):
    institution: str = Field(description="University or school name")
    degree: str = Field(description="Degree, major, or certification")
    year: Optional[str] = Field(description="Graduation year")
    grade: Optional[str] = Field(
        description="CGPA, percentage, marks, or GPA (e.g., '3.8/4.0' or '85%')"
    )


class Certification(BaseModel):
    name: str = Field(description="Name of the certificate")
    issuer: str = Field(description="Organization that issued it (e.g., AWS, Coursera)")
    year: Optional[str] = Field(description="Year obtained")


class ResumeSchema(BaseModel):
    """Deeply structured extraction of a resume with LLM analysis."""

    # Personal Info
    full_name: str
    email: str
    phone: Optional[str]
    location: Optional[str]
    social_urls: List[SocialProfile] = Field(default_factory=list)

    # Professional Content
    summary: str = Field(description="Professional summary or objective")
    skills: List[str] = Field(description="Core technical and soft skills")
    experience: List[Experience]
    projects: List[Project] = Field(description="Personal or open-source projects")
    education: List[Education]
    certifications: List[Certification]
    interests: List[str] = Field(description="Hobbies or personal interests")

    # AI Analysis Fields
    recommended_roles: List[str] = Field(
        description="List of roles this candidate is most suitable for based on their profile"
    )
    overall_score: str = Field(
        description="Overall candidate rating from 0 to 10 based on the usefulness and relevance of recommended roles"
    )
    analysis_justification: str = Field(
        description="Briefly explain why these roles were recommended"
    )

    # The Catch-all
    additional_info: Dict[str, str] = Field(
        default_factory=dict,
        description="Any other miscellaneous info found (e.g., Volunteering, Awards, Publications)",
    )

    @field_validator("overall_score")
    @classmethod
    def validate_score_range(cls, v: str) -> str:
        # Clean the string: take only the first part before a slash or space
        # e.g., "8/10" -> "8", "Score 9" -> "9"
        cleaned = v.split("/")[0].strip().split(" ")[-1]

        try:
            score = float(cleaned)
            if not 0 <= score <= 10:
                raise ValueError
            # Return as a clean string like "8"
            return str(int(score) if score.is_integer() else score)
        except (ValueError, TypeError):
            raise ValueError("overall_score must be a numeric value between 0 and 10")
