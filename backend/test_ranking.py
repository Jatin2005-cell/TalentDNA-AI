from app.services.candidate_service import load_candidates
from app.services.ranking_engine import rank_candidates


job_data = {
    "job_title": "Full Stack Developer",

    "required_skills": [
        "React",
        "Node.js",
        "MongoDB",
        "Docker"
    ],

    "experience": "3 years",

    "education": "B.Tech"
}

candidates = load_candidates("app/uploads/candidates.csv")

ranked = rank_candidates(candidates, job_data)

print("\nTop 10 Candidates\n")

for candidate in ranked[:10]:
    print(
        candidate["rank"],
        candidate["full_name"],
        candidate["score"]
    )