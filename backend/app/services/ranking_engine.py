from app.services.scoring import calculate_score


def rank_candidates(candidates, job_data):
    """
    Rank all candidates based on TalentDNA Score.
    """

    ranked_candidates = []

    for candidate in candidates:

        score = calculate_score(candidate, job_data)

        ranked_candidates.append({
            "candidate_id": candidate["candidate_id"],
            "name": candidate["full_name"],      # <-- frontend ke liye
            "email": candidate["email"],
            "phone": candidate["phone"],
            "location": candidate["location"],
            "experience_years": candidate["experience_years"],
            "education": candidate["education"],
            "skills": candidate["skills"],
            "current_role": candidate["current_role"],
            "current_company": candidate["current_company"],
            "projects": candidate["projects"],
            "score": score,
            "gem": score >= 90                  # <-- Hidden Gem
        })

    ranked_candidates.sort(
        key=lambda x: x["score"],
        reverse=True
    )

    for index, candidate in enumerate(ranked_candidates):
        candidate["rank"] = index + 1

    return ranked_candidates