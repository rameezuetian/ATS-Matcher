from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Candidate
from .serializers import CandidateSerializer
from ai_engine.resume_parser import parse_resume
from ai_engine.matcher import compute_final_score


class CandidateViewSet(viewsets.ModelViewSet):
    queryset = Candidate.objects.all()
    serializer_class = CandidateSerializer
    permission_classes = [AllowAny]  # external candidates

    def perform_create(self, serializer):
        # 1. Save candidate + resume
        candidate = serializer.save()
        resume_path = candidate.resume.path

        # 2. Parse resume text
        try:
            parsed_text = parse_resume(resume_path)
            candidate.parsed_resume = parsed_text
        except Exception as e:
            print("Resume parsing failed:", e)
            parsed_text = ""

        # 3. Run AI matching
        job = candidate.job
        
        try:
            result = compute_final_score(job, parsed_text)
            # 4. Store AI results
            candidate.ai_score = result["final_score"]
            candidate.ai_explanation = result
        except Exception as e:
            print("Score matching failed:", e)
            candidate.ai_score = 0
            candidate.ai_explanation = {"error": str(e)}

        candidate.save()
