def calculate_score(candidate, job_data):
    """
    Calculate TalentDNA Score
    """

    score = 0

    # -----------------------------
    # Skills Matching (40 Marks)
    # -----------------------------

    required_skills = [
        skill.lower().strip()
        for skill in job_data.get("required_skills", [])
    ]

    candidate_skills = [
        skill.lower().strip()
        for skill in candidate["skills"].split(",")
    ]

    matched_skills = list(set(required_skills) & set(candidate_skills))

    if required_skills:
        skills_score = (len(matched_skills) / len(required_skills)) * 40
    else:
        skills_score = 0

    score += skills_score

    # -----------------------------
    # Experience (25 Marks)
    # -----------------------------

    experience_text = str(job_data.get("experience", ""))

    required_exp = 0

    import re

    numbers = re.findall(r"\d+", experience_text)

    if numbers:
        required_exp = int(numbers[0])

    candidate_exp = int(candidate["experience_years"])

    if candidate_exp >= required_exp:
        score += 25
    else:
        score += (candidate_exp / max(required_exp, 1)) * 25

    # -----------------------------
    # Education (10 Marks)
    # -----------------------------

    education = str(job_data.get("education", "")).lower()

    if education in candidate["education"].lower():
        score += 10

    # -----------------------------
    # Projects (10 Marks)
    # -----------------------------

    projects = int(candidate["projects"])

    score += min(projects, 10)

    # -----------------------------
    # Certifications (15 Marks)
    # -----------------------------

    cert = candidate["certifications"]

    if cert != "None":
        score += 15

    return round(score, 2)