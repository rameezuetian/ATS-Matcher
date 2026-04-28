from sentence_transformers import SentenceTransformer, util

# Load once (IMPORTANT for performance)
model = SentenceTransformer('all-MiniLM-L6-v2')


def semantic_similarity(text1, text2):
    emb1 = model.encode(text1, convert_to_tensor=True)
    emb2 = model.encode(text2, convert_to_tensor=True)
    score = util.cos_sim(emb1, emb2).item()
    return round(score * 100, 2)


def compute_final_score(job, candidate_text):
    """
    Weighted scoring:
    - Semantic similarity: 70%
    - Skill overlap: 30%
    """

    semantic_score = semantic_similarity(
        job.description + " " + job.required_skills,
        candidate_text
    )

    job_skills = set(job.required_skills.lower().split(','))
    resume_words = set(candidate_text.split())

    matched_skills = job_skills.intersection(resume_words)
    skill_score = (len(matched_skills) / max(len(job_skills), 1)) * 100

    final_score = (0.7 * semantic_score) + (0.3 * skill_score)

    explanation = {
        "semantic_similarity": semantic_score,
        "matched_skills": list(matched_skills),
        "skill_score": round(skill_score, 2),
        "final_score": round(final_score, 2),
    }

    return explanation
