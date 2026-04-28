from django.shortcuts import render
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Job
from .serializers import Jobserializer
from .permission import IsRecruiterOrAdmin
from rest_framework import viewsets

class JobViewSet(viewsets.ModelViewSet):
    serializer_class = Jobserializer

    def get_permissions(self):
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAuthenticated(), IsRecruiterOrAdmin()]

    def get_queryset(self):
        user = self.request.user
        if user.is_anonymous:
            return Job.objects.all()
        if user.role == 'admin':
            return Job.objects.all()
        return Job.objects.filter(recruiter=user)
    
    def perform_create(self, serializer):
        serializer.save(recruiter=self.request.user)
