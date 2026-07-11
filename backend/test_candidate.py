from app.services.candidate_service import load_candidates

candidates = load_candidates("app/uploads/candidates.csv")

print(f"Total Candidates: {len(candidates)}")
print(candidates[0])