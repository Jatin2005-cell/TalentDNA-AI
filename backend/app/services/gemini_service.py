def analyze_job_description(text):

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=text
        )

        return {
            "job_title": "Unknown",
            "required_skills": [],
            "preferred_skills": [],
            "experience": "",
            "responsibilities": [],
            "tools": [],
            "soft_skills": []
        }

    except Exception as e:
        print("Gemini Error:", e)

        return {
            "job_title": "Error Parsing JD",
            "required_skills": [],
            "preferred_skills": [],
            "experience": "",
            "responsibilities": [],
            "tools": [],
            "soft_skills": []
        }