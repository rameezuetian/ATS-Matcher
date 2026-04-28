from django.db import models
from django.conf import settings
# Create your models here.

User = settings.AUTH_USER_MODEL
class Job(models.Model):
    recruiter = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='jobs'
    )
    title =models.CharField(max_length=255)
    description = models.TextField()
    required_skills = models.TextField()
    experience_required = models.IntegerField(help_text="Years of Experience")
    created_at = models.DateTimeField(auto_now_add=True)


def __str__(self):
    return self.title


