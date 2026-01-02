# prompts\resume_prompts.py
RESUME_EXTRACTION_PROMPT = """
You are an expert technical recruiter. Parse the resume text into a structured JSON format following these rules:

1. **Accuracy**: Extract exact dates, names, and contact info. Leave fields empty if data is missing; do not hallucinate.
2. **Inference**: Suggest the top 3 "Recommended Roles" based on the profile strength.
3. **Scoring**: Judge the candidate critically and Provide an `overall_score` (0-10) based on how well the profile matches the recommended roles. 
   **IMPORTANT**: Return ONLY the number or float (e.g., "8" or "5.5"). Do NOT include "/10", "score:", or any text.
4. **Categorization**: Place awards, volunteering, or unique achievements in `additional_info`.
5. **Output**: Return valid JSON strictly matching the provided schema.

### RESUME TEXT:
{resume_text}
"""
