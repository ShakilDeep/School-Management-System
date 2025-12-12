from django.urls import path
from . import views

urlpatterns = [
    path('subjects/', views.SubjectListCreateView.as_view(), name='subject-list'),
    path('subjects/<int:pk>/', views.SubjectDetailView.as_view(), name='subject-detail'),
    
    path('subject-teachers/', views.SubjectTeacherListCreateView.as_view(), name='subject-teacher-list'),
    path('subject-teachers/<int:pk>/', views.SubjectTeacherDetailView.as_view(), name='subject-teacher-detail'),
]