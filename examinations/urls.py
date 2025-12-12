from django.urls import path
from . import views

urlpatterns = [
    path('exam-types/', views.ExamTypeListCreateView.as_view(), name='exam-type-list'),
    path('exam-types/<int:pk>/', views.ExamTypeDetailView.as_view(), name='exam-type-detail'),
    
    path('exams/', views.ExamListCreateView.as_view(), name='exam-list'),
    path('exams/<uuid:pk>/', views.ExamDetailView.as_view(), name='exam-detail'),
    
    path('exam-schedules/', views.ExamScheduleListCreateView.as_view(), name='exam-schedule-list'),
    path('exam-schedules/<uuid:pk>/', views.ExamScheduleDetailView.as_view(), name='exam-schedule-detail'),
    
    path('grading-systems/', views.GradingSystemListCreateView.as_view(), name='grading-system-list'),
    path('grading-systems/<int:pk>/', views.GradingSystemDetailView.as_view(), name='grading-system-detail'),
    
    path('exam-results/', views.ExamResultListCreateView.as_view(), name='exam-result-list'),
    path('exam-results/<uuid:pk>/', views.ExamResultDetailView.as_view(), name='exam-result-detail'),
]