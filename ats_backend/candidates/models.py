from django.db import models
from django.conf import settings
from jobs.models import Job

User = settings.AUTH_USER_MODEL

class Candidate(models.Model):
    job = models.ForeignKey(
        Job,
        on_delete=models.CASCADE,
        related_name='candidates'
    )
    name = models.CharField(max_length=255)
    email = models.EmailField()
    resume = models.FileField(upload_to='resumes/')
    applied_at = models.DateTimeField(auto_now_add=True)
    parsed_resume = models.TextField(blank=True)
    ai_score = models.FloatField(null=True, blank=True)
    ai_explanation = models.JSONField(null=True, blank=True)



    def __str__(self):
        return f"{self.name} - {self.job.title}"
