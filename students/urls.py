from django.urls import path
from . import views

urlpatterns = [
    path('academic-years/', views.AcademicYearListCreateView.as_view(), name='academic-year-list'),
    path('academic-years/<int:pk>/', views.AcademicYearDetailView.as_view(), name='academic-year-detail'),
    
    path('classes/', views.ClassListCreateView.as_view(), name='class-list'),
    path('classes/<int:pk>/', views.ClassDetailView.as_view(), name='class-detail'),
    
    path('sections/', views.SectionListCreateView.as_view(), name='section-list'),
    path('sections/<int:pk>/', views.SectionDetailView.as_view(), name='section-detail'),
    
    path('students/', views.StudentListCreateView.as_view(), name='student-list'),
    path('students/<uuid:pk>/', views.StudentDetailView.as_view(), name='student-detail'),
    
    path('parents/', views.ParentListCreateView.as_view(), name='parent-list'),
    path('parents/<uuid:pk>/', views.ParentDetailView.as_view(), name='parent-detail'),
    
    path('student-parents/', views.StudentParentListCreateView.as_view(), name='student-parent-list'),
    path('student-parents/<int:pk>/', views.StudentParentDetailView.as_view(), name='student-parent-detail'),
]